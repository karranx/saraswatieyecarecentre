// Booking System with PhonePe Integration
class BookingSystem {
  constructor() {
    this.apiBaseUrl = 'http://localhost:3000/api'
    this.initializeEventListeners()
  }

  initializeEventListeners() {
    const appointmentForm = document.getElementById('appointmentForm')
    if (appointmentForm) {
      appointmentForm.addEventListener('submit', this.handleFormSubmission.bind(this))
    }

    // Check for booking status on page load (for redirect pages)
    this.checkBookingStatus()
  }

  async handleFormSubmission(e) {
    e.preventDefault()
    
    const formData = new FormData(e.target)
    const bookingData = {
      patientName: formData.get('patientName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      age: parseInt(formData.get('age')),
      gender: formData.get('gender'),
      appointmentDate: formData.get('appointmentDate'),
      appointmentTime: formData.get('appointmentTime'),
      serviceType: formData.get('serviceType'),
      symptoms: formData.get('symptoms') || ''
    }

    // Validate required fields
    if (!this.validateBookingData(bookingData)) {
      return
    }

    try {
      this.showLoading(true)
      
      const response = await fetch(`${this.apiBaseUrl}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData)
      })

      const result = await response.json()

      if (result.success) {
        // Store booking ID for reference
        localStorage.setItem('currentBookingId', result.bookingId)
        localStorage.setItem('merchantTransactionId', result.merchantTransactionId)
        
        // Redirect to PhonePe payment
        window.location.href = result.paymentUrl
      } else {
        this.showError(result.error || 'Failed to create booking')
      }
    } catch (error) {
      console.error('Booking error:', error)
      this.showError('Failed to create booking. Please try again.')
    } finally {
      this.showLoading(false)
    }
  }

  validateBookingData(data) {
    const requiredFields = ['patientName', 'email', 'phone', 'age', 'gender', 'appointmentDate', 'appointmentTime', 'serviceType']
    const missing = requiredFields.filter(field => !data[field])
    
    if (missing.length > 0) {
      this.showError(`Please fill in all required fields: ${missing.join(', ')}`)
      return false
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      this.showError('Please enter a valid email address')
      return false
    }

    // Phone validation (Indian format)
    const phoneRegex = /^[6-9]\d{9}$/
    if (!phoneRegex.test(data.phone)) {
      this.showError('Please enter a valid 10-digit mobile number')
      return false
    }

    // Age validation
    if (data.age < 1 || data.age > 120) {
      this.showError('Please enter a valid age')
      return false
    }

    // Date validation (cannot book in the past or more than 30 days ahead)
    const selectedDate = new Date(data.appointmentDate)
    const today = new Date()
    const maxDate = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000))
    
    today.setHours(0, 0, 0, 0)
    selectedDate.setHours(0, 0, 0, 0)

    if (selectedDate < today) {
      this.showError('Cannot book appointments for past dates')
      return false
    }

    if (selectedDate > maxDate) {
      this.showError('Cannot book appointments more than 30 days in advance')
      return false
    }

    return true
  }

  async checkBookingStatus() {
    const urlParams = new URLSearchParams(window.location.search)
    const bookingId = urlParams.get('bookingId')
    const error = urlParams.get('error')
    const merchantTransactionId = localStorage.getItem('merchantTransactionId')

    if (error) {
      this.showError(`Booking failed: ${error}`)
      return
    }

    if (bookingId) {
      if (window.location.pathname.includes('booking-success')) {
        this.showSuccessPage(bookingId)
      } else if (window.location.pathname.includes('booking-failed')) {
        this.showFailurePage(bookingId)
      }
    }

    // Poll payment status if we have a merchant transaction ID
    if (merchantTransactionId && !bookingId) {
      this.pollPaymentStatus(merchantTransactionId)
    }
  }

  async pollPaymentStatus(merchantTransactionId) {
    const maxAttempts = 60 // 5 minutes max
    let attempts = 0

    const poll = async () => {
      try {
        const response = await fetch(`${this.apiBaseUrl}/payment/status/${merchantTransactionId}`)
        const result = await response.json()

        if (result.success && result.booking) {
          const booking = result.booking
          
          if (booking.paymentStatus === 'paid') {
            localStorage.removeItem('merchantTransactionId')
            window.location.href = `/booking-success?bookingId=${booking.id}`
            return
          } else if (booking.paymentStatus === 'failed') {
            localStorage.removeItem('merchantTransactionId')
            window.location.href = `/booking-failed?bookingId=${booking.id}`
            return
          }
        }

        attempts++
        if (attempts < maxAttempts) {
          setTimeout(poll, 5000) // Check every 5 seconds
        } else {
          this.showError('Payment verification timeout. Please contact support.')
        }
      } catch (error) {
        console.error('Payment status check error:', error)
        attempts++
        if (attempts < maxAttempts) {
          setTimeout(poll, 5000)
        }
      }
    }

    poll()
  }

  showSuccessPage(bookingId) {
    const content = `
      <div class="booking-result success">
        <div class="result-icon">✅</div>
        <h2>Booking Confirmed!</h2>
        <p>Your appointment has been successfully booked.</p>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Payment:</strong> ₹300 (Paid)</p>
        <div class="next-steps">
          <h3>Next Steps:</h3>
          <ul>
            <li>You will receive a confirmation email shortly</li>
            <li>Please arrive 15 minutes before your appointment</li>
            <li>Bring a valid ID and previous medical records</li>
          </ul>
        </div>
        <button onclick="window.location.href='/'" class="btn-primary">Back to Home</button>
      </div>
    `
    this.showResultPage(content)
  }

  showFailurePage(bookingId) {
    const content = `
      <div class="booking-result failure">
        <div class="result-icon">❌</div>
        <h2>Booking Failed</h2>
        <p>Unfortunately, your booking could not be completed.</p>
        ${bookingId ? `<p><strong>Booking ID:</strong> ${bookingId}</p>` : ''}
        <p>Your payment will be refunded if it was processed.</p>
        <div class="actions">
          <button onclick="window.location.href='/appointment.html'" class="btn-primary">Try Again</button>
          <button onclick="window.location.href='/contact.html'" class="btn-secondary">Contact Support</button>
        </div>
      </div>
    `
    this.showResultPage(content)
  }

  showResultPage(content) {
    document.body.innerHTML = `
      <div class="container">
        <header>
          <div class="logo">
            <img src="/assets/image/logo.png" alt="Saraswati Eye Care" />
          </div>
        </header>
        <main style="padding: 2rem; text-align: center;">
          ${content}
        </main>
      </div>
      <style>
        .booking-result { max-width: 500px; margin: 0 auto; padding: 2rem; }
        .result-icon { font-size: 4rem; margin-bottom: 1rem; }
        .success { color: #4CAF50; }
        .failure { color: #f44336; }
        .next-steps { text-align: left; margin: 2rem 0; }
        .next-steps ul { padding-left: 1.5rem; }
        .actions { margin-top: 2rem; }
        .btn-primary, .btn-secondary { 
          padding: 0.75rem 1.5rem; 
          margin: 0.5rem; 
          border: none; 
          border-radius: 4px; 
          cursor: pointer; 
          text-decoration: none;
          display: inline-block;
        }
        .btn-primary { background: #7157A0; color: white; }
        .btn-secondary { background: #ccc; color: #333; }
      </style>
    `
  }

  showLoading(show) {
    let loader = document.getElementById('bookingLoader')
    
    if (show && !loader) {
      loader = document.createElement('div')
      loader.id = 'bookingLoader'
      loader.innerHTML = `
        <div class="loader-overlay">
          <div class="loader-content">
            <div class="spinner"></div>
            <p>Processing your booking...</p>
          </div>
        </div>
      `
      document.body.appendChild(loader)
    } else if (!show && loader) {
      loader.remove()
    }
  }

  showError(message) {
    let errorDiv = document.getElementById('bookingError')
    
    if (!errorDiv) {
      errorDiv = document.createElement('div')
      errorDiv.id = 'bookingError'
      errorDiv.className = 'booking-error'
      document.body.appendChild(errorDiv)
    }
    
    errorDiv.innerHTML = `
      <div class="error-content">
        <span class="error-message">${message}</span>
        <button onclick="this.parentElement.parentElement.remove()" class="error-close">×</button>
      </div>
    `
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      if (errorDiv) errorDiv.remove()
    }, 5000)
  }
}

// Initialize the booking system when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new BookingSystem()
})

// CSS for loading and error states
const style = document.createElement('style')
style.textContent = `
  .loader-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }

  .loader-content {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    text-align: center;
  }

  .spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #7157A0;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 1rem;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .booking-error {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #f44336;
    color: white;
    padding: 1rem;
    border-radius: 4px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    z-index: 9998;
    max-width: 400px;
  }

  .error-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .error-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0;
    margin-left: 1rem;
  }
`
document.head.appendChild(style)