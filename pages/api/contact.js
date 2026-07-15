import { Resend } from 'resend'

const resend = new Resend(process.env.ALUMINUM_CONTACT_FORM)

const TO_EMAIL   = 'aluminiumfort25@gmail.com'
const FROM_EMAIL = 'Aluminium Fort <onboarding@resend.dev>' // swap to your verified domain later

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, phone, email, type, message } = req.body

  if (!name || !phone || !email || !type || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to:   TO_EMAIL,
      replyTo: email,
      subject: `New Enquiry: ${type} — ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:8px">
          <div style="background:#0d0d0d;padding:16px 24px;border-radius:6px 6px 0 0;margin:-24px -24px 24px">
            <h1 style="color:#c8a96e;font-size:18px;margin:0">Aluminium Fort — New Website Enquiry</h1>
          </div>

          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;width:140px;font-weight:600">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#111">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:600">Phone</td>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#111">${phone}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:600">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#111">${email}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:600">Project Type</td>
              <td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#111">${type}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#6b7280;font-weight:600;vertical-align:top">Message</td>
              <td style="padding:10px 0;color:#111;white-space:pre-wrap">${message}</td>
            </tr>
          </table>

          <div style="margin-top:24px;padding:14px 16px;background:#fefce8;border:1px solid #fde047;border-radius:6px;font-size:13px;color:#713f12">
            ⚡ Respond within 2 hours — reply directly to this email to reach ${name} at ${email}
          </div>

          <p style="margin-top:20px;font-size:12px;color:#9ca3af;text-align:center">
            Sent from the contact form at aluminiumfort.in
          </p>
        </div>
      `,
    })

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Resend error:', err)
    return res.status(500).json({ error: 'Failed to send email. Please try again.' })
  }
}
