import { http } from '@/core/http'
import type { DictItemOption } from '@/core/dict'
import type { DictItemForm, DictTypeForm, DictTypeItem } from '@/views/system/dict/types'

export const dictApi = {
  listTypes: (keyword?: string) => http.get<DictTypeItem[]>('/api/v1/dicts/types', { params: { keyword } }),
  createType: (data: DictTypeForm) => http.post<DictTypeItem>('/api/v1/dicts/types', data),
  updateType: (id: string, data: Partial<DictTypeForm>) => http.put<DictTypeItem>(`/api/v1/dicts/types/${id}`, data),
  removeType: (id: string) => http.delete<void>(`/api/v1/dicts/types/${id}`),

  listItems: (params: { dictCode: string; keyword?: string; status?: number | null }) =>
    http.get<DictItemOption[]>('/api/v1/dicts/items', { params }),
  createItem: (data: DictItemForm) => http.post<DictItemOption>('/api/v1/dicts/items', data),
  updateItem: (id: string, data: Partial<DictItemForm>) =>
    http.put<DictItemOption>(`/api/v1/dicts/items/${id}`, data),
  reorderItems: (ids: string[]) => http.put<void>('/api/v1/dicts/items/reorder', { ids }),
  removeItem: (id: string) => http.delete<void>(`/api/v1/dicts/items/${id}`),
}
