import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sendEmail } from './email.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
try {
  process.loadEnvFile(resolve(root, '.env'))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const recipient = process.argv[2]?.trim()
if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
  console.error('Informe um endereço válido: npm run test:email -- pessoa@exemplo.com')
  process.exitCode = 1
} else {
  try {
    await sendEmail({
      to: recipient,
      subject: 'Healthcare — teste de envio de e-mail',
      text: 'Este é um teste de recebimento de e-mail do portal Healthcare.',
      html: '<p>Este é um teste de recebimento de e-mail do portal Healthcare.</p>',
    })
    console.log(`E-mail aceito pelo Resend para ${recipient}. Confira a caixa de entrada e spam.`)
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Falha ao enviar o e-mail de teste.')
    process.exitCode = 1
  }
}
