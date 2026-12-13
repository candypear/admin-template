export type DataScopeType = 'all' | 'dept_and_sub' | 'dept' | 'self' | 'custom'

export interface RoleItem {
  id: string
  name: string
  code: string
  sort: number
  status: number
  dataScope: DataScopeType
  customDeptIds: string[]
  menuIds: string[]
  permissionCodes: string[]
  memberCount: number
  isSuper?: boolean
  remark?: string
  createdAt: string
}

export interface RoleQuery {
  keyword?: string
  status?: number | null
  page?: number
  pageSize?: number
}

export interface RoleForm {
  id?: string
  name: string
  code: string
  sort: number
  status: number
  remark?: string
}

export interface RolePermissionPayload {
  menuIds: string[]
  permissionCodes: string[]
  dataScope: DataScopeType
  customDeptIds: string[]
}
