import { createCrudApi, http } from '@/core/http'
import type { ImportTaskProgress } from '@/core/components'
import type { SearchResultItem } from '@/core/search'
import type { UserForm, UserItem, UserQuery } from '@/views/system/user/types'

export const userApi = {
  ...createCrudApi<UserItem, UserQuery, UserForm>('/api/v1/users'),
  assignRoles: (id: string, roleIds: string[]) =>
    http.put(`/api/v1/users/${id}/roles`, { roleIds }),
  batchAssignRoles: (payload: {
    userIds: string[]
    roleIds: string[]
    mode: 'append' | 'replace'
  }) => http.post('/api/v1/users/batch-roles', payload),
  importTask: (payload: { rows: Record<string, string>[]; duplicateStrategy: 'skip' | 'overwrite' }) =>
    http.post<{ taskId: string }>('/api/v1/users/import', payload),
  pollImportTask: (taskId: string) =>
    http.get<ImportTaskProgress>(`/api/v1/users/import/${taskId}`, { _silent: true }),
  quickSearch: (keyword: string, signal?: AbortSignal) =>
    http.get<SearchResultItem[]>('/api/v1/users/quick-search', { params: { keyword }, signal }),
}
