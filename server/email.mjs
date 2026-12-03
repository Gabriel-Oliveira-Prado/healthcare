export class EmailConfigurationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'EmailConfigurationError'
  }
}

export async function sendEmail({ to, subject, html, text }) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.EMAIL_FROM
  if (!apiKey || !from)
    throw new EmailConfigurationError('Configure RESEND_API_KEY e EMAIL_FROM para enviar e-mails.')

  const endpoint = process.env.NODE_ENV === 'test' && process.env.RESEND_API_URL
    ? process.env.RESEND_API_URL
    : 'https://api.resend.com/emails'
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: [to], subject, html, text }),
  })
  if (!response.ok)
    throw new Error(`O Resend recusou o envio (HTTP ${response.status}).`)
}
