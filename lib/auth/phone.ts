const FA = '۰۱۲۳۴۵۶۷۸۹'
const AR = '٠١٢٣٤٥٦٧٨٩'

// ورودی‌هایی مثل ۰۹۱۲۱۲۳۴۵۶۷ ، +98912... ، 0098912... ، 912... را به 09121234567 تبدیل می‌کند.
// اگر معتبر نبود null برمی‌گرداند.
export function normalizePhone(input: string): string | null {
  let s = input.trim().replace(/[\s\-()]/g, '')
  s = s.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d))).replace(/[٠-٩]/g, (d) => String(AR.indexOf(d)))
  s = s.replace(/^(\+98|0098|98)/, '0')
  if (/^9\d{9}$/.test(s)) s = '0' + s
  return /^09\d{9}$/.test(s) ? s : null
}