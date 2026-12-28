import nodemailer from "nodemailer";

export async function sendLeadEmail({ name, phone, email, website, message }) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEAD_RECEIVER_EMAIL || user;

  if (!to || !user || !pass) {
    console.warn("Mail skipped: missing SMTP_USER, SMTP_PASS, or LEAD_RECEIVER_EMAIL");
    return { skipped: true };
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const info = await transporter.sendMail({
    from: `"Adkoma Digital Leads" <${user}>`,
    to,
    replyTo: email,
    subject: `New Lead: ${name} (${phone})`,
    html: `
      <h2>New Consultation Enquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Website:</strong> ${website || "N/A"}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });

  console.log("Lead email sent:", info.messageId);
  return info;
}
