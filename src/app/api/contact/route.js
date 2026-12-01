import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { smtpConfig } from '@/config';

export async function POST(req) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    const { host, port, user, pass, ownerEmail } = smtpConfig;

    if (!host || !user || !pass) {
      return NextResponse.json(
        { error: 'SMTP is not configured yet.' },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    const ownerAddress = ownerEmail || user;

    // 1. Send notification to portfolio owner
    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to: ownerAddress,
      replyTo: email,
      subject: `New Message from ${name}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #0b1324;">
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone / WhatsApp:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Details:</strong><br/>${(message || 'Not provided').replace(/\n/g, '<br/>')}</p>
        </div>
      `,
    });

    // 2. Send confirmation copy to the user on the spot
    await transporter.sendMail({
      from: `"Anoop Srivastav" <${user}>`,
      to: email,
      subject: 'Thanks for reaching out — Message Received',
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #0b1324;">
          <p>Hi ${name},</p>
          <p>Thank you for reaching out. I have received your details and will get back to you shortly.</p>
          <p style="color:#475569; font-size: 13px;"><strong>Your submitted details:</strong><br/>${(message || 'General Message').replace(/\n/g, '<br/>')}</p>
          <p>Best regards,<br/><strong>Anoop Srivastav</strong></p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SMTP contact error:', err);
    return NextResponse.json(
      { error: 'Failed to send email. Please check SMTP credentials.' },
      { status: 500 }
    );
  }
}
