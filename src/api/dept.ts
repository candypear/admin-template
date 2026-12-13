import { http } from '@/core/http'
import type { DeptForm, DeptItem } from '@/views/system/dept/types'

export const deptApi = {
  listAll: () => http.get<DeptItem[]>('/api/v1/depts'),
  create: (data: DeptForm) => http.post<DeptItem>('/api/v1/depts', data),
  update: (id: string, data: DeptForm) => http.put<DeptItem>(`/api/v1/depts/${id}`, data),
  remove: (id: string) => http.delete<void>(`/api/v1/depts/${id}`),
}
