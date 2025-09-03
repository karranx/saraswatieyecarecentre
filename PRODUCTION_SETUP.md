# PhonePe Production Setup Guide

## ⚠️ CRITICAL: Read Before Going Live

### Prerequisites for Production

1. **Business Registration**
   - Registered business entity (Company, Partnership, or Proprietorship)
   - Valid GST Number
   - Business PAN Card
   - Business Bank Account

2. **PhonePe Merchant Account**
   - Register at: https://business.phonepe.com/
   - Complete KYC verification
   - Wait for approval (2-3 business days)

### Getting Production Credentials

1. **Login to PhonePe Business Dashboard**
   - URL: https://business.phonepe.com/
   - Use your registered email/phone

2. **Navigate to API Keys Section**
   - Go to Settings → API Keys
   - You'll find:
     - Merchant ID (starts with M or PROD)
     - Salt Key (keep this SECRET!)
     - Salt Index (usually 1)

3. **Important Notes**
   - Salt Key is shown only once - save it securely
   - If lost, you'll need to regenerate (invalidates old key)
   - Never share or commit these credentials to Git

### Updating Environment Variables

Replace the placeholders in `.env` with your actual credentials:

```env
# PhonePe Production Configuration
PHONEPE_MERCHANT_ID=M1234567890  # Your actual merchant ID
PHONEPE_SALT_KEY=abcd1234-5678-90ef-ghij-klmnopqrstuv  # Your actual salt key
PHONEPE_SALT_INDEX=1
PHONEPE_ENV=PROD
```

### Production Callback URL

Update the callback URL to your production domain:

```env
PHONEPE_CALLBACK_URL=https://yourdomain.com/api/payment/callback
```

### Frontend URL Updates

Update for production redirects:

```env
FRONTEND_URL=https://yourdomain.com
```

### Testing Production Setup

1. **Start with Small Amount**
   - Test with ₹1 first
   - Verify money is received in bank account

2. **Check Webhook**
   - Ensure callback URL is publicly accessible
   - Check server logs for webhook hits

3. **Monitor Transactions**
   - Use PhonePe Dashboard to track payments
   - Check settlement reports

### Security Checklist

- [ ] Salt Key stored securely (environment variable)
- [ ] Never logged or exposed in frontend
- [ ] HTTPS enabled on production server
- [ ] Callback URL uses HTTPS
- [ ] Database backups configured
- [ ] Error logging enabled
- [ ] Rate limiting implemented

### Common Production Issues

1. **"Invalid Merchant" Error**
   - Verify merchant ID is correct
   - Ensure account is activated

2. **"Invalid Checksum" Error**
   - Check salt key is correct
   - Verify salt index matches

3. **Callback Not Received**
   - Ensure URL is publicly accessible
   - Check firewall/security group settings
   - Verify HTTPS certificate is valid

4. **Settlement Issues**
   - Complete bank account verification
   - Check settlement schedule (usually T+1)

### Support Contacts

- **PhonePe Business Support**: 080-68727374
- **Email**: merchant.support@phonepe.com
- **Dashboard**: https://business.phonepe.com/support

### Go-Live Checklist

Before accepting real payments:

- [ ] Production credentials configured
- [ ] SSL certificate installed
- [ ] Backup system in place
- [ ] Error monitoring configured
- [ ] Terms & Conditions updated
- [ ] Privacy Policy includes payment info
- [ ] Refund policy defined
- [ ] Customer support process ready
- [ ] Test transaction completed successfully
- [ ] Settlement verified in bank account

### Monitoring

Set up monitoring for:
- Payment success rate
- Failed transactions
- Webhook failures
- API response times
- Server uptime

### Compliance

Ensure compliance with:
- RBI guidelines for digital payments
- PCI DSS (handled by PhonePe)
- Data protection laws
- Tax regulations

## Important Reminders

1. **NEVER commit production credentials to Git**
2. **Always use HTTPS in production**
3. **Keep credentials in secure environment variables**
4. **Monitor transactions daily initially**
5. **Have a rollback plan ready**

## Production API Endpoints

When `PHONEPE_ENV=PROD`, the system automatically uses:
- Base URL: `https://api.phonepe.com/apis/hermes`
- Pay API: `https://api.phonepe.com/apis/hermes/pg/v1/pay`
- Status API: `https://api.phonepe.com/apis/hermes/pg/v1/status`

## After Go-Live

1. Monitor first 10 transactions closely
2. Check settlement reports daily
3. Keep customer support ready
4. Document any issues for PhonePe support
5. Set up automated alerts for failures

---

**Note**: This is real money. Test thoroughly before launching to customers.