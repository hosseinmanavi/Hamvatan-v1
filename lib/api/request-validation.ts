import type { RequestInput } from './backend'

type ValidationResult = { ok: true; data: Partial<RequestInput> } | { ok: false }

export function validateRequestInput(value: unknown, partial: boolean): ValidationResult {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false }
  const body = value as Record<string, unknown>
  const keys = Object.keys(body)
  if (keys.length === 0 || keys.some((key) => !['title', 'description', 'categoryId', 'cityId'].includes(key))) return { ok: false }
  const result: Partial<RequestInput> = {}
  for (const key of ['title', 'description'] as const) {
    const value = body[key]
    if (value === undefined) {
      if (!partial) return { ok: false }
      continue
    }
    if (typeof value !== 'string') return { ok: false }
    const trimmed = value.trim()
    if (!trimmed || trimmed.length > (key === 'title' ? 200 : 10000)) return { ok: false }
    result[key] = trimmed
  }
  for (const key of ['categoryId', 'cityId'] as const) {
    const value = body[key]
    if (value === undefined) continue
    if (value !== null && (typeof value !== 'string' || !value.trim() || value.length > 128)) return { ok: false }
    result[key] = typeof value === 'string' ? value.trim() : null
  }
  return { ok: true, data: result }
}

export async function readRequestInput(request: Request, partial: boolean): Promise<ValidationResult> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return { ok: false }
  const length = Number(request.headers.get('content-length') ?? 0)
  if (!Number.isFinite(length) || length > 32768) return { ok: false }
  if (!request.body) return { ok: false }
  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 32768) {
        await reader.cancel()
        return { ok: false }
      }
      text += decoder.decode(value, { stream: true })
    }
    text += decoder.decode()
    return validateRequestInput(JSON.parse(text), partial)
  } catch {
    return { ok: false }
  } finally {
    reader.releaseLock()
  }
}
