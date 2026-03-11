import emailjs from '@emailjs/browser';

export interface EmailData {
    name: string;
    email: string;
}

export async function sendConfirmationEmail(data: EmailData): Promise<boolean> {
    try {
        const templateParams = {
            to_name: data.name,
            to_email: data.email,
            company_name: 'Chara Love',
            message: `Hi ${data.name},
                Thank you for joining our exclusive list! We're excited to have you on board.
                
                We'll be launching soon with premium, eco-friendly bathroom products that will transform your daily routine into a luxurious spa-like experience.
                
                You'll be the first to know when we launch, and we'll send you special offers available only to our early supporters.
                
                Stay tuned!
                
                Best regards,
                The Chara Love Team
                
                CHARA - LOVE THE BEAUTY
                Transforming your bathroom into a sanctuary.`,
        };

        const result = await emailjs.send(
            process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
            process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
            templateParams,
            process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
        );

        return result.status === 200;
    } catch (error) {
        console.error('Error sending confirmation email:', error);
        return false;
    }
}
