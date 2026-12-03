import { getApiBackend, type RequestInput } from './backend'
import { apiData, apiError, pagination, unavailable } from './http'
import { readRequestInput } from './request-validation'

type DetailContext = { params: Promise<{ id: string }> }

const unauthorized = () => apiError(401, 'UNAUTHORIZED', 'برای ادامه وارد حساب خود شوید.')
const notFound = () => apiError(404, 'NOT_FOUND', 'نیاز موردنظر یافت نشد یا قابل ویرایش نیست.')
const invalid = () => apiError(400, 'INVALID_INPUT', 'اطلاعات ارسالی معتبر نیست.')
const failure = () => apiError(500, 'INTERNAL_ERROR', 'انجام درخواست امکان‌پذیر نیست.')

export async function listRequests(request: Request) {
  const backend = getApiBackend()
  if (!backend) return unavailable()
  try {
    const session = await backend.authenticate(request)
    if (!session) return unauthorized()
    const page = pagination(request.url)
    if (!page) return invalid()
    return apiData(await backend.requests.listOwned(session.userId, page))
  } catch { return failure() }
}

export async function createRequest(request: Request) {
  const backend = getApiBackend()
  if (!backend) return unavailable()
  try {
    const session = await backend.authenticate(request)
    if (!session) return unauthorized()
    const input = await readRequestInput(request, false)
    if (!input.ok) return invalid()
    return apiData(await backend.requests.createOwned(session.userId, input.data as RequestInput), 201)
  } catch { return failure() }
}

export async function getRequest(request: Request, context: DetailContext) {
  const backend = getApiBackend()
  if (!backend) return unavailable()
  try {
    const session = await backend.authenticate(request)
    if (!session) return unauthorized()
    const { id } = await context.params
    if (!id || id.length > 128) return invalid()
    const result = await backend.requests.findOwned(id, session.userId)
    return result ? apiData(result) : notFound()
  } catch { return failure() }
}

export async function updateRequest(request: Request, context: DetailContext) {
  const backend = getApiBackend()
  if (!backend) return unavailable()
  try {
    const session = await backend.authenticate(request)
    if (!session) return unauthorized()
    const { id } = await context.params
    if (!id || id.length > 128) return invalid()
    const input = await readRequestInput(request, true)
    if (!input.ok) return invalid()
    const result = await backend.requests.updateOwnedDraft(id, session.userId, input.data)
    return result ? apiData(result) : notFound()
  } catch { return failure() }
}

export async function deleteRequest(request: Request, context: DetailContext) {
  const backend = getApiBackend()
  if (!backend) return unavailable()
  try {
    const session = await backend.authenticate(request)
    if (!session) return unauthorized()
    const { id } = await context.params
    if (!id || id.length > 128) return invalid()
    return await backend.requests.deleteOwnedDraft(id, session.userId) ? apiData({ deleted: true }) : notFound()
  } catch { return failure() }
}
