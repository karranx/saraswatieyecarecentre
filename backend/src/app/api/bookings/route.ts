import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '../../../payload.config'
import { phonePeService } from '../../../lib/phonepe'

// Handle CORS preflight requests
export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}

export async function POST(req: NextRequest) {
  try {
    const payload = await getPayload({ config: configPromise })
    const body = await req.json()

    // Validate required fields
    const { patientName, email, phone, age, gender, appointmentDate, appointmentTime, serviceType } = body

    if (!patientName || !email || !phone || !age || !gender || !appointmentDate || !appointmentTime || !serviceType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { 
          status: 400,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          },
        }
      )
    }

    // Check if appointment slot is available
    const existingBooking = await payload.find({
      collection: 'bookings',
      where: {
        and: [
          {
            appointmentDate: {
              equals: appointmentDate,
            },
          },
          {
            appointmentTime: {
              equals: appointmentTime,
            },
          },
          {
            status: {
              not_equals: 'cancelled',
            },
          },
        ],
      },
    })

    if (existingBooking.docs.length > 0) {
      return NextResponse.json(
        { error: 'This appointment slot is already booked' },
        { status: 409 }
      )
    }

    // Create booking record with pending status
    const booking = await payload.create({
      collection: 'bookings',
      data: {
        patientName,
        email,
        phone,
        age: parseInt(age),
        gender,
        appointmentDate,
        appointmentTime,
        serviceType,
        symptoms: body.symptoms || '',
        status: 'pending',
        paymentStatus: 'pending',
        paymentAmount: 300,
      },
    })

    // Initiate PhonePe payment
    const paymentResult = await phonePeService.initiatePayment({
      patientName,
      email,
      phone,
      amount: 300,
    })

    if (paymentResult.success) {
      // Update booking with merchant transaction ID
      await payload.update({
        collection: 'bookings',
        id: booking.id,
        data: {
          merchantTransactionId: paymentResult.merchantTransactionId,
        },
      })

      return NextResponse.json({
        success: true,
        bookingId: booking.id,
        paymentUrl: paymentResult.paymentUrl,
        merchantTransactionId: paymentResult.merchantTransactionId,
      }, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      })
    } else {
      // Delete the booking if payment initiation fails
      await payload.delete({
        collection: 'bookings',
        id: booking.id,
      })

      return NextResponse.json(
        { error: 'Failed to initiate payment', details: paymentResult.message },
        { 
          status: 500,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          },
        }
      )
    }
  } catch (error) {
    console.error('Booking creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const payload = await getPayload({ config: configPromise })
    const { searchParams } = new URL(req.url)
    
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')
    const email = searchParams.get('email')

    const where: any = {}
    
    if (status) {
      where.status = { equals: status }
    }
    
    if (email) {
      where.email = { equals: email }
    }

    const bookings = await payload.find({
      collection: 'bookings',
      where,
      page,
      limit,
      sort: '-createdAt',
    })

    return NextResponse.json({
      success: true,
      bookings: bookings.docs,
      totalDocs: bookings.totalDocs,
      totalPages: bookings.totalPages,
      page: bookings.page,
      limit: bookings.limit,
    })
  } catch (error) {
    console.error('Bookings fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}