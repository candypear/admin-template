import { http } from '@/core/http'
import type { MenuNode } from '@/core/auth'
import type { MenuFormPayload } from '@/views/system/menu/types'

export const menuApi = {
  tree: () => http.get<MenuNode[]>('/api/v1/menus'),
  create: (data: MenuFormPayload) => http.post<MenuNode>('/api/v1/menus', data),
  update: (id: string, data: Partial<MenuFormPayload>) => http.put<MenuNode>(`/api/v1/menus/${id}`, data),
  remove: (id: string) => http.delete<void>(`/api/v1/menus/${id}`),
}
