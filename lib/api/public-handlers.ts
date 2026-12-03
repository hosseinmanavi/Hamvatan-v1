import { getApiBackend, type PublicResource } from './backend'
import { apiData, apiError, pagination, unavailable } from './http'

type DetailContext = { params: Promise<{ id: string }> }

export function publicCollection(resource: PublicResource) {
  return async function GET(request: Request) {
    const backend = getApiBackend()
    if (!backend) return unavailable()
    const page = pagination(request.url)
    if (!page) return apiError(400, 'INVALID_PAGINATION', 'صفحه یا تعداد نتایج نامعتبر است.')
    try {
      return apiData(await backend.publicContent.listPublished(resource, page))
    } catch {
      return apiError(500, 'INTERNAL_ERROR', 'دریافت اطلاعات امکان‌پذیر نیست.')
    }
  }
}

export function publicDetail(resource: PublicResource) {
  return async function GET(_request: Request, context: DetailContext) {
    const backend = getApiBackend()
    if (!backend) return unavailable()
    const { id } = await context.params
    if (!id || id.length > 128) return apiError(400, 'INVALID_ID', 'شناسه نامعتبر است.')
    try {
      const item = await backend.publicContent.findPublished(resource, id)
      return item ? apiData(item) : apiError(404, 'NOT_FOUND', 'اطلاعات موردنظر یافت نشد.')
    } catch {
      return apiError(500, 'INTERNAL_ERROR', 'دریافت اطلاعات امکان‌پذیر نیست.')
    }
  }
}
