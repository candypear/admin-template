import { createCrudApi, http } from '@/core/http'
import type { RoleForm, RoleItem, RolePermissionPayload, RoleQuery } from '@/views/system/role/types'
import type { UserItem } from '@/views/system/user/types'

export const roleApi = {
  ...createCrudApi<RoleItem, RoleQuery, RoleForm>('/api/v1/roles'),
  savePermissions: (id: string, payload: RolePermissionPayload) =>
    http.put(`/api/v1/roles/${id}/permissions`, payload),
  getMembers: (id: string) => http.get<UserItem[]>(`/api/v1/roles/${id}/members`),
  addMembers: (id: string, userIds: string[]) =>
    http.post(`/api/v1/roles/${id}/members`, { userIds }),
  removeMember: (id: string, userId: string) =>
    http.delete(`/api/v1/roles/${id}/members/${userId}`),
}
