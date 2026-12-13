import { http, type PageResult } from '@/core/http'

export interface MessageManageItem {
  id: string
  title: string
  content: string
  category: 'notice' | 'todo' | 'announcement'
  targetType: 'all' | 'dept' | 'role' | 'user'
  targetLabel: string
  readCount: number
  totalCount: number
  status: 'sent' | 'withdrawn'
  senderName: string
  createdAt: string
  unreadUsers: Array<{ id: string; name: string; deptName: string }>
}

export interface PublishMessageForm {
  title: string
  content: string
  category: 'notice' | 'todo' | 'announcement'
  targetType: 'all' | 'dept' | 'role' | 'user'
  targetLabel: string
}

export const messageApi = {
  list: (params?: Record<string, unknown>) =>
    http.get<PageResult<MessageManageItem>>('/api/v1/messages', { params }),
  publish: (data: PublishMessageForm) => http.post<MessageManageItem>('/api/v1/messages', data),
  withdraw: (id: string) => http.post<MessageManageItem>(`/api/v1/messages/${id}/withdraw`),
  republish: (id: string) => http.post<MessageManageItem>(`/api/v1/messages/${id}/republish`),
  remove: (id: string) => http.delete<void>(`/api/v1/messages/${id}`),
}
