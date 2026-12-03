import 'server-only'

export type PublicResource = 'projects' | 'opportunities' | 'groups' | 'stories' | 'categories' | 'locations'

export type PublicItem = {
  id: string
  title: string
  description?: string | null
  slug?: string
}

export type RequestInput = {
  title: string
  description: string
  categoryId?: string | null
  cityId?: string | null
}

export type RequestRecord = RequestInput & {
  id: string
  ownerId: string
  status: 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  createdAt: Date
  updatedAt: Date
}

export interface ApiBackend {
  // The adapter must verify a real session; never trust an identity supplied in a request body.
  authenticate(request: Request): Promise<{ userId: string } | null>
  // Filter publication/approval status and private fields in the database query itself.
  publicContent: {
    listPublished(resource: PublicResource, pagination: { skip: number; take: number }): Promise<PublicItem[]>
    findPublished(resource: PublicResource, id: string): Promise<PublicItem | null>
  }
  requests: {
    listOwned(userId: string, pagination: { skip: number; take: number }): Promise<RequestRecord[]>
    findOwned(id: string, userId: string): Promise<RequestRecord | null>
    createOwned(userId: string, input: RequestInput): Promise<RequestRecord>
    // Ownership and DRAFT status must be part of each atomic update/delete query.
    updateOwnedDraft(id: string, userId: string, input: Partial<RequestInput>): Promise<RequestRecord | null>
    deleteOwnedDraft(id: string, userId: string): Promise<boolean>
  }
}

export function getApiBackend(): ApiBackend | null {
  return null
}
