import os
import logging
import httpx
from app.config import settings

logger = logging.getLogger("app")

def send_otp_email(to_email: str, otp: str):
    """
    Sends a 6-digit OTP to the provided email using Brevo's Transactional Email API.
    Requires BREVO_API_KEY and BREVO_SENDER_EMAIL to be set in .env.
    """
    api_key = settings.brevo_api_key
    sender_email = settings.brevo_sender_email
    sender_name = settings.brevo_sender_name
    
    # Check if configured, fall back to console OTP logging if missing or placeholders are present
    is_not_configured = (
        not api_key or 
        api_key == "your-brevo-api-key-here" or 
        not sender_email or 
        sender_email == "your-verified-sender-email@domain.com"
    )
    
    if is_not_configured:
        logger.warning(f"Brevo credentials not found in settings. Falling back to console OTP: {otp} for {to_email}")
        return

    try:
        url = "https://api.brevo.com/v3/smtp/email"
        headers = {
            "accept": "application/json",
            "api-key": api_key,
            "content-type": "application/json"
        }
        
        # HTML body
        html = f"""
        <html>
          <body style="font-family: Arial, sans-serif; background-color: #f4f4f5; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
              <h2 style="color: #4f46e5; text-align: center;">AI Research Assistant</h2>
              <p style="font-size: 16px; color: #374151;">Hello,</p>
              <p style="font-size: 16px; color: #374151;">Please use the following verification code to complete your registration:</p>
              <div style="text-align: center; margin: 30px 0;">
                <span style="display: inline-block; font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #111827; background-color: #f3f4f6; padding: 15px 30px; border-radius: 8px;">
                  {otp}
                </span>
              </div>
              <p style="font-size: 14px; color: #6b7280; text-align: center;">This code will expire in 10 minutes.</p>
              <p style="font-size: 14px; color: #6b7280; text-align: center;">If you didn't request this, you can safely ignore this email.</p>
            </div>
          </body>
        </html>
        """
        
        payload = {
            "sender": {
                "name": sender_name,
                "email": sender_email
            },
            "to": [
                {
                    "email": to_email
                }
            ],
            "subject": "Your AI Research Assistant Verification Code",
            "htmlContent": html
        }
        
        logger.info(f"Sending OTP to {to_email} via Brevo HTTP API...")
        response = httpx.post(url, json=payload, headers=headers, timeout=15)
        response.raise_for_status()
        logger.info(f"OTP email successfully sent to {to_email} via Brevo")
        
    except Exception as e:
        logger.error(f"Failed to send OTP email to {to_email} via Brevo: {str(e)}")
        raise e
