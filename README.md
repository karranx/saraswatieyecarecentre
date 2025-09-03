# Saraswati Eye Care Centre - Booking System

A complete appointment booking system with PhonePe payment integration for Saraswati Eye Care Centre. Built with Payload CMS backend and vanilla JavaScript frontend.

## Features

- **Online Appointment Booking**: Patients can book appointments with date/time selection
- **Payment Integration**: PhonePe payment gateway integration (₹300 booking fee)
- **CMS Management**: Admin panel to manage bookings, patients, and appointments
- **Email Notifications**: Automatic confirmation emails
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
saraswati-home/
├── backend/                 # Payload CMS + Next.js Backend
│   ├── src/
│   │   ├── collections/     # Payload collections (Users, Bookings, Media)
│   │   ├── lib/            # Utilities (PhonePe integration)
│   │   └── app/            # Next.js API routes
│   ├── package.json
│   └── .env
├── frontend/               # Static HTML Frontend  
│   ├── assets/
│   │   ├── js/            # JavaScript files
│   │   └── css/           # Stylesheets
│   ├── appointment.html   # Main booking form
│   ├── booking-success.html
│   └── booking-failed.html
└── .env                   # Environment variables
```

## Backend Setup

### Prerequisites

- Node.js 18+ and npm/pnpm
- PostgreSQL database
- PhonePe merchant account (for payment integration)

### Installation

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   Copy the `.env` file and update with your values:
   ```env
   # Database
   DATABASE_URI=postgresql://postgres:password@localhost:5432/saraswati_booking
   PAYLOAD_SECRET=your-super-secret-jwt-key-change-this-in-production
   
   # PhonePe Configuration (UAT Test Credentials)
   PHONEPE_MERCHANT_ID=PGTESTPAYUAT86
   PHONEPE_SALT_KEY=96434309-7796-489d-8924-ab56988a6076
   PHONEPE_SALT_INDEX=1
   PHONEPE_ENV=UAT  # Use PROD for production
   PHONEPE_CALLBACK_URL=http://localhost:3000/api/payment/callback
   
   # Server Configuration
   PORT=3000
   SERVER_URL=http://localhost:3000
   
   # Email Configuration (Optional)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   EMAIL_FROM=your-email@gmail.com
   ```

4. **Database Setup**:
   - Create a PostgreSQL database
   - Update the `DATABASE_URI` in your `.env` file

5. **Generate Types**:
   ```bash
   npm run generate:types
   ```

6. **Start Development Server**:
   ```bash
   npm run dev
   ```

The backend will be available at `http://localhost:3000`

### Admin Panel

Access the admin panel at `http://localhost:3000/admin` to:
- View and manage bookings
- Add/edit users
- Monitor payments
- Manage media files

## Frontend Setup

The frontend is a static HTML/CSS/JS application that can be served using any web server.

### Using Live Server (VS Code)

1. Install the "Live Server" extension in VS Code
2. Right-click on `frontend/index.html` 
3. Select "Open with Live Server"
4. The site will open at `http://127.0.0.1:5501` (or similar)

### Using Python's built-in server

```bash
cd frontend
python3 -m http.server 8000
```

### Using Node.js http-server

```bash
cd frontend
npx http-server -p 8000
```

## PhonePe Integration

### UAT Test Mode (Pre-configured)

The system comes with PhonePe UAT test credentials pre-configured:

- **Merchant ID**: `PGTESTPAYUAT86`
- **Salt Key**: `96434309-7796-489d-8924-ab56988a6076` 
- **Salt Index**: `1`
- **Environment**: `UAT`
- **API Base URL**: `https://api-preprod.phonepe.com/apis/pg-sandbox`

### Test Payment Methods

For testing payments in UAT mode, use these test card details:

**Test Debit Card:**
- Card Number: `4242424242424242`
- Card Type: VISA Debit
- Expiry Month: `12`
- Expiry Year: `2027`
- CVV: `936`

**Test Credit Card:**
- Card Number: `4208585190116667`
- Card Type: VISA Credit  
- Expiry Month: `06`
- Expiry Year: `2027`
- CVV: `508`

**Test UPI ID:**
- Use any valid-looking UPI ID format for testing (e.g., `test@paytm`)

### Production Setup

1. **Register with PhonePe**: Complete merchant onboarding at [PhonePe Business](https://business.phonepe.com/)
2. **Get Production Credentials**: 
   - Production Merchant ID
   - Production Salt Key
   - Salt Index (usually 1)
3. **Update Environment Variables**:
   ```env
   PHONEPE_MERCHANT_ID=your_production_merchant_id
   PHONEPE_SALT_KEY=your_production_salt_key
   PHONEPE_ENV=PROD
   ```
4. **Update URLs**: Change callback URLs to your production domain
5. **Live Testing**: Test with small amounts before going live

### Important Notes

- **Never use test credentials in production**
- **Salt Key is sensitive**: Keep it secure and never expose it in frontend code
- **Webhook Security**: PhonePe uses the salt key to sign webhook callbacks
- **Transaction Limits**: UAT has limits on transaction amounts and frequency

## API Endpoints

### Booking Management

- `POST /api/bookings` - Create new booking with payment
- `GET /api/bookings` - List bookings (with filters)

### Payment Processing

- `POST /api/payment/callback` - PhonePe webhook
- `GET/POST /api/payment/success` - Payment success handler  
- `GET /api/payment/status/[merchantTransactionId]` - Check payment status

## Booking Flow

1. **Patient fills booking form** on `appointment.html`
2. **Form validation** ensures all required fields are complete
3. **Backend creates booking** record with "pending" status
4. **PhonePe payment initiated** with ₹300 amount
5. **Patient redirected** to PhonePe payment page
6. **Payment processing** via PhonePe gateway
7. **Webhook callback** updates booking status based on payment result
8. **Patient redirected** to success/failure page with booking details
9. **Email confirmation** sent to patient (if configured)

## Database Schema

### Bookings Collection

| Field | Type | Description |
|-------|------|-------------|
| patientName | string | Patient's full name |
| email | string | Contact email |
| phone | string | Mobile number |
| age | number | Patient age |
| gender | select | male/female/other |
| appointmentDate | date | Appointment date |
| appointmentTime | select | Time slot |
| serviceType | select | Type of service needed |
| symptoms | textarea | Patient symptoms/concerns |
| status | select | pending/confirmed/completed/cancelled |
| paymentStatus | select | pending/paid/failed/refunded |
| paymentAmount | number | Amount paid (₹300) |
| transactionId | string | PhonePe transaction ID |
| merchantTransactionId | string | Internal transaction ID |
| paymentResponse | json | Full PhonePe response |

## Deployment

### Backend Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Deploy to your hosting provider** (Vercel, Railway, DigitalOcean, etc.)

3. **Set environment variables** in your hosting platform

4. **Update CORS settings** in `next.config.mjs` to your production domain

### Frontend Deployment  

1. **Update API URLs** in `assets/js/booking.js` to point to your production backend

2. **Deploy static files** to any web server or CDN (Netlify, Vercel, etc.)

## Security Considerations

- **Environment Variables**: Never commit `.env` files to version control
- **CORS Configuration**: Update CORS settings for production domains
- **Payment Security**: PhonePe handles PCI compliance for payment processing
- **Input Validation**: All user inputs are validated on both frontend and backend
- **Database Access**: Use strong database credentials and restrict access

## Troubleshooting

### Common Issues

1. **CORS Error**: Make sure the backend server is running and CORS is configured correctly
2. **Database Connection**: Verify PostgreSQL is running and credentials are correct
3. **PhonePe Errors**: Check merchant ID, salt key, and environment settings
4. **Payment Callback**: Ensure callback URL is accessible from PhonePe servers

### Logs and Debugging

- Backend logs: Check console output when running `npm run dev`
- Payment logs: PhonePe responses are logged in the database
- Browser console: Check for JavaScript errors in frontend

## Support

For technical support or questions about the booking system:
- Email: tech-support@saraswatieyecare.com
- Phone: +91-XXXXXXXXXX

## License

This project is proprietary software for Saraswati Eye Care Centre.