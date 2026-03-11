import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const { name, email, phone } = await request.json();

        // Validate input
        if (!name || !email || !phone) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        // Submit to Google Form
        const formData = new FormData();
        formData.append(process.env.GOOGLE_FORM_NAME_FIELD!, name);
        formData.append(process.env.GOOGLE_FORM_EMAIL_FIELD!, email);
        formData.append(process.env.GOOGLE_FORM_PHONE_FIELD!, phone);

        const response = await fetch(process.env.GOOGLE_FORM_ACTION_URL!, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Failed to submit to Google Form');
        }

        return NextResponse.json({ 
            success: true, 
            message: 'Lead submitted successfully' 
        });

    } catch (error) {
        console.error('Error submitting lead:', error);
        return NextResponse.json(
            { error: 'Failed to submit lead' },
            { status: 500 }
        );
    }
}