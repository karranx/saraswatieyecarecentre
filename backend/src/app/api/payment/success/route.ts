import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '../../../../payload.config'
import { phonePeService } from '../../../../lib/phonepe'

export async function POST(req: NextRequest) {
  try {
    const payload = await getPayload({ config: configPromise })
    const { searchParams } = new URL(req.url)
    const merchantTransactionId = searchParams.get('txnId')
    const isMock = searchParams.get('mock') === 'true'

    if (!merchantTransactionId) {
      return NextResponse.redirect(
        `${process.env.FRONTEND_URL || 'http://127.0.0.1:5501'}/booking-failed.html?error=missing-transaction-id`,
      )
    }

    // Handle mock payment in development
    const statusResult = isMock 
      ? { success: true, status: 'COMPLETED', transactionId: 'MOCK_TXN_' + Date.now() }
      : await phonePeService.checkPaymentStatus(merchantTransactionId)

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
      return NextResponse.redirect(
        `${process.env.FRONTEND_URL || 'http://127.0.0.1:5501'}/booking-failed.html?error=booking-not-found`,
      )
    }

    const booking = bookings.docs[0]

    if (statusResult.success && statusResult.status === 'COMPLETED') {
      // Update booking status
      await payload.update({
        collection: 'bookings',
        id: booking.id,
        data: {
          paymentStatus: 'paid',
          status: 'confirmed',
          transactionId: statusResult.transactionId,
        },
      })

      return NextResponse.redirect(
        `${process.env.FRONTEND_URL || 'http://127.0.0.1:5501'}/booking-success.html?bookingId=${booking.id}`,
      )
    } else {
      // Payment failed
      await payload.update({
        collection: 'bookings',
        id: booking.id,
        data: {
          paymentStatus: 'failed',
        },
      })

      return NextResponse.redirect(
        `${process.env.FRONTEND_URL || 'http://127.0.0.1:5501'}/booking-failed.html?bookingId=${booking.id}`,
      )
    }
  } catch (error) {
    console.error('Payment success handler error:', error)
    return NextResponse.redirect(`${process.env.FRONTEND_URL || 'http://127.0.0.1:5501'}/booking-failed.html?error=server-error`)
  }
}

export async function GET(req: NextRequest) {
  return POST(req)
}
