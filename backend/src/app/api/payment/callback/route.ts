import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '../../../../payload.config'
import { phonePeService } from '../../../../lib/phonepe'

export async function POST(req: NextRequest) {
  try {
    const payload = await getPayload({ config: configPromise })
    const body = await req.json()
    
    const { response } = body
    const checksum = req.headers.get('X-VERIFY') || ''

    // Verify the callback
    if (!phonePeService.verifyCallback(response, checksum)) {
      console.error('Invalid callback checksum')
      return NextResponse.json({ error: 'Invalid checksum' }, { status: 400 })
    }

    // Decode the response
    const decodedResponse = JSON.parse(Buffer.from(response, 'base64').toString())
    console.log('PhonePe Callback Response:', decodedResponse)

    const merchantTransactionId = decodedResponse.data.merchantTransactionId
    const transactionId = decodedResponse.data.transactionId
    const state = decodedResponse.data.state

    // Find the booking
    const bookings = await payload.find({
      collection: 'bookings',
      where: {
        merchantTransactionId: {
          equals: merchantTransactionId,
        },
      },
    })

    if (bookings.docs.length === 0) {
      console.error('Booking not found for transaction:', merchantTransactionId)
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
    }

    const booking = bookings.docs[0]

    // Update booking based on payment status
    let updateData: any = {
      transactionId,
      paymentResponse: decodedResponse,
    }

    if (state === 'COMPLETED') {
      updateData.paymentStatus = 'paid'
      updateData.status = 'confirmed'
    } else if (state === 'FAILED' || state === 'CANCELLED') {
      updateData.paymentStatus = 'failed'
    }

    await payload.update({
      collection: 'bookings',
      id: booking.id,
      data: updateData,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Payment callback error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}