import crypto from 'crypto'
import { v4 as uuidv4 } from 'uuid'

interface PhonePeConfig {
  merchantId: string
  saltKey: string
  saltIndex: number
  env: 'UAT' | 'PROD'
  callbackUrl: string
}

interface PaymentRequest {
  merchantId: string
  merchantTransactionId: string
  amount: number
  merchantUserId: string
  redirectUrl: string
  redirectMode: string
  callbackUrl: string
  mobileNumber?: string
  paymentInstrument: {
    type: 'PAY_PAGE'
  }
}

class PhonePeService {
  private config: PhonePeConfig
  private baseUrl: string

  constructor() {
    this.config = {
      merchantId: process.env.PHONEPE_MERCHANT_ID || '',
      saltKey: process.env.PHONEPE_SALT_KEY || '',
      saltIndex: parseInt(process.env.PHONEPE_SALT_INDEX || '1'),
      env: (process.env.PHONEPE_ENV as 'UAT' | 'PROD') || 'UAT',
      callbackUrl: process.env.PHONEPE_CALLBACK_URL || 'http://localhost:3000/api/payment/callback'
    }
    
    this.baseUrl = this.config.env === 'PROD' 
      ? 'https://api.phonepe.com/apis/hermes'
      : 'https://api-preprod.phonepe.com/apis/pg-sandbox'
  }

  private generateChecksum(payload: string): string {
    const string = payload + '/pg/v1/pay' + this.config.saltKey
    const hash = crypto.createHash('sha256').update(string).digest('hex')
    const checksum = hash + '###' + this.config.saltIndex
    
    console.log('Checksum calculation:', {
      saltKey: this.config.saltKey.substring(0, 10) + '...',
      saltIndex: this.config.saltIndex,
      hashInput: string.substring(0, 50) + '...',
      hash: hash.substring(0, 20) + '...',
      finalChecksum: checksum.substring(0, 30) + '...'
    })
    
    return checksum
  }

  private generateStatusChecksum(merchantTransactionId: string): string {
    const string = `/pg/v1/status/${this.config.merchantId}/${merchantTransactionId}` + this.config.saltKey
    return crypto.createHash('sha256').update(string).digest('hex') + '###' + this.config.saltIndex
  }

  async initiatePayment(bookingDetails: {
    patientName: string
    email: string
    phone: string
    amount: number
  }) {
    // Validate configuration
    if (!this.config.merchantId || !this.config.saltKey) {
      console.error('PhonePe configuration missing:', {
        merchantId: !!this.config.merchantId,
        saltKey: !!this.config.saltKey
      })
      
      return {
        success: false,
        message: 'PhonePe configuration is incomplete. Please set PHONEPE_MERCHANT_ID and PHONEPE_SALT_KEY in your .env file.',
        error: 'Missing merchant credentials'
      }
    }

    // Prevent using placeholder values in production
    if (this.config.merchantId.includes('YOUR_PRODUCTION') || 
        this.config.saltKey.includes('YOUR_PRODUCTION')) {
      console.error('Production placeholders detected. Please update with real credentials.')
      
      return {
        success: false,
        message: 'Please update .env file with real PhonePe production credentials.',
        error: 'Placeholder credentials detected'
      }
    }

    const merchantTransactionId = `TXN_${Date.now()}_${uuidv4().substring(0, 8)}`
    
    // Clean and validate phone number
    const cleanPhone = bookingDetails.phone.replace(/\D/g, '')
    const formattedPhone = cleanPhone.length === 10 ? cleanPhone : undefined
    
    console.log('Processing payment for:', {
      email: bookingDetails.email,
      phone: bookingDetails.phone,
      cleanPhone,
      formattedPhone,
      amount: bookingDetails.amount
    })
    
    const paymentRequest: PaymentRequest = {
      merchantId: this.config.merchantId,
      merchantTransactionId,
      amount: bookingDetails.amount * 100, // Amount in paise
      merchantUserId: bookingDetails.email.substring(0, 50), // Limit length
      redirectUrl: `${process.env.SERVER_URL}/api/payment/success?txnId=${merchantTransactionId}`,
      redirectMode: 'POST',
      callbackUrl: this.config.callbackUrl,
      mobileNumber: formattedPhone, // Only include if valid 10-digit number
      paymentInstrument: {
        type: 'PAY_PAGE'
      }
    }

    console.log('PhonePe Payment Request Details:', {
      merchantTransactionId,
      amount: paymentRequest.amount,
      merchantId: this.config.merchantId,
      baseUrl: this.baseUrl,
      fullPayload: paymentRequest
    })

    const payload = JSON.stringify(paymentRequest)
    const payloadBase64 = Buffer.from(payload).toString('base64')
    const checksum = this.generateChecksum(payloadBase64)
    
    console.log('Request Payload (decoded):', payload)
    console.log('Request Payload (base64):', payloadBase64.substring(0, 50) + '...')

    try {
      console.log('Making PhonePe API call to:', `${this.baseUrl}/pg/v1/pay`)
      console.log('Request headers:', {
        'Content-Type': 'application/json',
        'X-VERIFY': checksum.substring(0, 20) + '...' // Log partial checksum
      })

      const requestBody = {
        request: payloadBase64
      }
      
      console.log('Full request body being sent:', JSON.stringify(requestBody))
      
      const response = await fetch(`${this.baseUrl}/pg/v1/pay`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-VERIFY': checksum,
          'accept': 'application/json'
        },
        body: JSON.stringify(requestBody)
      })

      const result = await response.json()
      console.log('PhonePe API Response:', {
        status: response.status,
        success: result.success,
        message: result.message,
        code: result.code
      })
      
      if (result.success) {
        return {
          success: true,
          merchantTransactionId,
          paymentUrl: result.data.instrumentResponse.redirectInfo.url,
          data: result.data
        }
      } else {
        console.error('PhonePe payment failed:', result)
        return {
          success: false,
          message: result.message || 'Payment initiation failed',
          code: result.code,
          details: result
        }
      }
    } catch (error) {
      console.error('PhonePe payment initiation error:', error)
      return {
        success: false,
        message: 'Failed to initiate payment',
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  async checkPaymentStatus(merchantTransactionId: string) {
    const checksum = this.generateStatusChecksum(merchantTransactionId)

    try {
      const response = await fetch(
        `${this.baseUrl}/pg/v1/status/${this.config.merchantId}/${merchantTransactionId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'X-VERIFY': checksum,
            'X-MERCHANT-ID': this.config.merchantId
          }
        }
      )

      const result = await response.json()
      
      if (result.success) {
        return {
          success: true,
          status: result.data.state,
          transactionId: result.data.transactionId,
          amount: result.data.amount,
          paymentInstrument: result.data.paymentInstrument,
          data: result.data
        }
      } else {
        return {
          success: false,
          message: result.message,
          code: result.code
        }
      }
    } catch (error) {
      console.error('PhonePe status check error:', error)
      return {
        success: false,
        message: 'Failed to check payment status',
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  verifyCallback(response: any, checksum: string): boolean {
    const payload = Buffer.from(response, 'base64').toString()
    const expectedChecksum = crypto
      .createHash('sha256')
      .update(payload + this.config.saltKey)
      .digest('hex') + '###' + this.config.saltIndex
    
    return checksum === expectedChecksum
  }
}

export const phonePeService = new PhonePeService()
export default PhonePeService