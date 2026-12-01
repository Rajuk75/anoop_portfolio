export const smtpConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  user: process.env.SMTP_USER || 'anoopgjnv@gmail.com',
  pass: process.env.SMTP_PASS || 'jfhmbxpyyxwdoidz',
  ownerEmail: process.env.OWNER_EMAIL || 'anoopgjnv@gmail.com',
};
