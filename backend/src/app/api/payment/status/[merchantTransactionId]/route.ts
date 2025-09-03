import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '../../../../../payload.config'
import { phonePeService } from '../../../../../lib/phonepe'

export async function GET(
  req: NextRequest,
  { params }: { params: { merchantTransactionId: string } }
) {
  try {
    const payload = await getPayload({ config: configPromise })
    const { merchantTransactionId } = params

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
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
    }

    const booking = bookings.docs[0]

    // Check payment status with PhonePe
    const statusResult = await phonePeService.checkPaymentStatus(merchantTransactionId)

    if (statusResult.success) {
      // Update booking if status changed
      let updateData: any = {}

      if (statusResult.status === 'COMPLETED' && booking.paymentStatus !== 'paid') {
        updateData.paymentStatus = 'paid'
        updateData.status = 'confirmed'
        updateData.transactionId = statusResult.transactionId
      } else if ((statusResult.status === 'FAILED' || statusResult.status === 'CANCELLED') && booking.paymentStatus === 'pending') {
        updateData.paymentStatus = 'failed'
      }

      if (Object.keys(updateData).length > 0) {
        await payload.update({
          collection: 'bookings',
          id: booking.id,
          data: updateData,
        })
        
        // Refresh booking data
        const updatedBooking = await payload.findByID({
          collection: 'bookings',
          id: booking.id,
        })

        return NextResponse.json({
          success: true,
          booking: updatedBooking,
          paymentStatus: statusResult,
        })
      }
    }

    return NextResponse.json({
      success: true,
      booking,
      paymentStatus: statusResult,
    })
  } catch (error) {
    console.error('Payment status check error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}