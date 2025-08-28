// Mock email service - in production, this would integrate with a real email service
export class EmailService {
  private static instance: EmailService;

  public static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  async sendOTP(email: string, otp: string): Promise<boolean> {
    try {
      // Mock implementation - in production, integrate with SendGrid, AWS SES, etc.
      console.log(`Sending OTP ${otp} to ${email}`);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, always return true
      // In production, this would actually send the email
      return true;
    } catch (error) {
      console.error('Failed to send OTP:', error);
      return false;
    }
  }

  generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}