import type { AxiosResponse } from 'axios'
import { http } from './index'

export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export interface CrudApi<T, Query = Record<string, unknown>, Form = Partial<T>> {
  list: (params?: Query) => Promise<PageResult<T>>
  detail: (id: string | number) => Promise<T>
  create: (data: Form) => Promise<T>
  update: (id: string | number, data: Form) => Promise<T>
  patch: (id: string | number, data: Partial<Form>) => Promise<T>
  remove: (id: string | number) => Promise<void>
  batchRemove: (ids: Array<string | number>) => Promise<void>
  exportFile: (payload?: Record<string, unknown>) => Promise<AxiosResponse<Blob>>
}

export function createCrudApi<T, Query = Record<string, unknown>, Form = Partial<T>>(
  baseUrl: string,
): CrudApi<T, Query, Form> {
  return {
    list: (params?: Query) => http.get<PageResult<T>>(baseUrl, { params }),
    detail: (id: string | number) => http.get<T>(`${baseUrl}/${id}`),
    create: (data: Form) => http.post<T>(baseUrl, data),
    update: (id: string | number, data: Form) => http.put<T>(`${baseUrl}/${id}`, data),
    patch: (id: string | number, data: Partial<Form>) => http.patch<T>(`${baseUrl}/${id}`, data),
    remove: (id: string | number) => http.delete<void>(`${baseUrl}/${id}`),
    batchRemove: (ids: Array<string | number>) =>
      http.delete<void>(`${baseUrl}/batch`, { data: { ids } }),
    exportFile: (payload?: Record<string, unknown>) =>
      http.post<AxiosResponse<Blob>>(`${baseUrl}/export`, payload, { responseType: 'blob' }),
  }
}
