import assert from 'node:assert/strict'
import test, { mock } from 'node:test'
import nodemailer from 'nodemailer'
import { POST } from '../app/api/bookings/route.ts'

const validBooking = {
  name: 'Asha Rao',
  phone: '+91 98765 43210',
  email: 'asha@example.com',
  country: 'India',
  dateOfBirth: '1990-03-12',
  timeOfBirth: '10:30',
  placeOfBirth: 'Pune, India',
  question: 'I would like to discuss a career change.',
  timezone: 'Asia/Kolkata',
  mode: 'WhatsApp',
  service: 'Kundali Reading',
  consent: true,
}

function createRequest(body, ip) {
  return new Request('http://localhost/api/bookings', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-real-ip': ip },
    body: JSON.stringify(body),
  })
}

test('booking requests validate details including country and send email through SMTP', async () => {
  const keys = ['SMTP_EMAIL', 'SMTP_PASSWORD', 'BOOKING_NOTIFICATION_EMAIL', 'GOOGLE_SHEETS_WEBHOOK_URL', 'GOOGLE_SHEETS_SECRET']
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]))
  const originalFetch = globalThis.fetch
  let sentMail
  let sheetPayload
  process.env.SMTP_EMAIL = 'sender@example.com'
  process.env.SMTP_PASSWORD = 'test-app-password'
  process.env.BOOKING_NOTIFICATION_EMAIL = 'team@example.com'
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/test/exec'
  process.env.GOOGLE_SHEETS_SECRET = 'sheet-secret-123'

  const transportMock = mock.method(nodemailer, 'createTransport', () => ({
    sendMail: async (mailOptions) => {
      sentMail = mailOptions
      return { messageId: 'email-test' }
    },
  }))
  globalThis.fetch = async (_url, options) => {
    sheetPayload = JSON.parse(options.body)
    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  }

  try {
    const response = await POST(createRequest(validBooking, 'booking-valid-test'))
    assert.equal(response.status, 200)
    assert.equal(sentMail.to, 'team@example.com')
    assert.match(sentMail.html, /Asha Rao/)
    assert.match(sentMail.html, /India/)
    assert.ok(sentMail.html.includes('Asia/Kolkata'))
    assert.equal(sheetPayload.secret, 'sheet-secret-123')
    assert.equal(sheetPayload.name, 'Asha Rao')
    assert.equal(sheetPayload.country, 'India')
  } finally {
    transportMock.mock.restore()
    globalThis.fetch = originalFetch
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key]
      else process.env[key] = previous[key]
    }
  }
})

test('booking requests still succeed if the Google Sheets webhook fails after email succeeds', async () => {
  const keys = ['SMTP_EMAIL', 'SMTP_PASSWORD', 'BOOKING_NOTIFICATION_EMAIL', 'GOOGLE_SHEETS_WEBHOOK_URL']
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]))
  const originalFetch = globalThis.fetch
  process.env.SMTP_EMAIL = 'sender@example.com'
  process.env.SMTP_PASSWORD = 'test-app-password'
  process.env.BOOKING_NOTIFICATION_EMAIL = 'team@example.com'
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/test/exec'

  const transportMock = mock.method(nodemailer, 'createTransport', () => ({
    sendMail: async () => ({ messageId: 'email-test' }),
  }))
  globalThis.fetch = async () => new Response('Server error', { status: 500 })

  try {
    const response = await POST(createRequest(validBooking, 'booking-sheet-fail-test'))
    assert.equal(response.status, 200)
  } finally {
    transportMock.mock.restore()
    globalThis.fetch = originalFetch
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key]
      else process.env[key] = previous[key]
    }
  }
})

test('missing current country of residence is rejected', async () => {
  const response = await POST(createRequest({ ...validBooking, country: '' }, 'booking-missing-country-test'))
  assert.equal(response.status, 400)
})

test('invalid timezone is rejected before contacting the email provider', async () => {
  const response = await POST(createRequest({ ...validBooking, timezone: 'Not/A_Timezone' }, 'booking-invalid-test'))
  assert.equal(response.status, 400)
})

test('booking requests are not reported as sent without email configuration', async () => {
  const keys = ['SMTP_EMAIL', 'SMTP_PASSWORD', 'BOOKING_NOTIFICATION_EMAIL']
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]))
  for (const key of keys) delete process.env[key]

  try {
    const response = await POST(createRequest(validBooking, 'booking-unconfigured-test'))
    assert.equal(response.status, 503)
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key]
      else process.env[key] = previous[key]
    }
  }
})
