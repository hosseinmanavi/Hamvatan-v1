import fs from 'node:fs'
import pg from 'pg'

const url = new URL(process.env.DATABASE_URL)
console.log('host:', url.host)

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL.split('?')[0],
  ssl: { ca: fs.readFileSync('ca.pem', 'utf-8'), rejectUnauthorized: true },
})

try {
  await client.connect()
  console.log('OK: اتصال امن برقرار شد')
} catch (e) {
  console.log('ERR:', e.message)
} finally {
  await client.end().catch(() => {})
}