import { http } from '@/core/http'
import type { ArticleForm } from '@/views/content/article/types'

export const articleApi = {
  getDraft: () => http.get<ArticleForm>('/api/v1/articles/draft'),
  save: (data: ArticleForm) => http.post<ArticleForm>('/api/v1/articles', data),
}
