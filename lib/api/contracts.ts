type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
type RouteContract = { pattern: RegExp; methods: readonly ApiMethod[] }

const collection = ['GET', 'POST'] as const
const detail = ['GET', 'PATCH', 'DELETE'] as const
const readOnly = ['GET'] as const
const mutation = ['POST'] as const

const routes: readonly RouteContract[] = [
  { pattern: /^auth\/(register|login|logout|forgot-password|reset-password|verify-email)$/, methods: mutation },
  { pattern: /^auth\/session$/, methods: readOnly },
  { pattern: /^me\/(profile|skills|settings)$/, methods: ['GET', 'PATCH'] },
  { pattern: /^me\/(requests|participations|opportunities|notifications)$/, methods: readOnly },
  { pattern: /^me\/notifications\/[^/]+\/read$/, methods: mutation },
  { pattern: /^(projects|opportunities|groups|stories|pages|categories|locations)$/, methods: readOnly },
  { pattern: /^(projects|opportunities|groups|stories|pages)\/[^/]+$/, methods: readOnly },
  { pattern: /^(homepage|map|search)$/, methods: readOnly },
  { pattern: /^requests$/, methods: collection },
  { pattern: /^requests\/[^/]+$/, methods: detail },
  { pattern: /^requests\/[^/]+\/history$/, methods: readOnly },
  { pattern: /^requests\/[^/]+\/(submit|approve|reject|assign|convert-to-project)$/, methods: mutation },
  { pattern: /^projects\/[^/]+\/(members|reports)$/, methods: collection },
  { pattern: /^opportunities\/[^/]+\/requirements$/, methods: collection },
  { pattern: /^opportunities\/[^/]+\/(submit|approve|pause|close)$/, methods: mutation },
  { pattern: /^requirements\/[^/]+\/applications$/, methods: collection },
  { pattern: /^applications\/[^/]+\/(accept|reject|withdraw)$/, methods: mutation },
  { pattern: /^groups\/[^/]+\/(members|projects|requests|opportunities)$/, methods: collection },
  { pattern: /^files$/, methods: mutation },
  { pattern: /^files\/[^/]+$/, methods: ['GET', 'DELETE'] },
  { pattern: /^admin\/(dashboard|reports|audit-logs)$/, methods: readOnly },
  { pattern: /^admin\/(users|roles|needs|projects|opportunities|applications|volunteers|groups|homepage|stories|pages|media|categories|locations|notifications|settings)$/, methods: collection },
  { pattern: /^admin\/(users|roles|needs|projects|opportunities|applications|volunteers|groups|homepage|stories|pages|media|categories|locations|notifications|settings)\/[^/]+$/, methods: detail },
]

export function findRouteContract(segments: string[]) {
  const path = segments.join('/')
  return routes.find((route) => route.pattern.test(path))
}
