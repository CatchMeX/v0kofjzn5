export interface CMSContent {
  [key: string]: any
}

export interface CMSResponse {
  success: boolean
  data: CMSContent[]
  total: number
}

export interface SchemaField {
  type: 'string' | 'textarea' | 'select' | 'boolean' | 'date' | 'number' | 'image'
  label: string
  required?: boolean
  description?: string
  validation?: {
    maxLength?: number
    minLength?: number
    pattern?: string
  }
  options?: string[]
  default?: any
}

export interface ContentSchema {
  title: string
  description?: string
}

export interface SchemaConfig {
  [key: string]: ContentSchema
}

export async function sendSchemaToHeadlessCMS(
  cmsUrl: string,
  apiKey: string,
  websiteId: string,
  schema: SchemaConfig
): Promise<boolean> {
  try {
    // 构建正确的API地址
    const apiUrl = `${cmsUrl}/api/websites/${websiteId}/schema`
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': apiKey
      },
      body: JSON.stringify({
        schema: schema
      })
    })

    if (!response.ok) {
      console.error('Schema同步失败:', response.status, response.statusText)
      return false
    }

    const result = await response.json()
    return result.success === true
  } catch (error) {
    console.error('发送Schema失败:', error)
    return false
  }
}

export async function fetchCMSContent(
  cmsUrl: string,
  apiKey: string,
  websiteId: string,
  schemaKey?: string,
  status: string = 'published',
  limit: number = 20,
  offset: number = 0
): Promise<CMSResponse | null> {
  try {
    const params = new URLSearchParams({
      website_id: websiteId,
      status,
      limit: limit.toString(),
      offset: offset.toString()
    })

    if (schemaKey) {
      params.append('schema_key', schemaKey)
    }

    const response = await fetch(`${cmsUrl}/api/content?${params}`, {
      headers: {
        'Authorization': apiKey
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('获取CMS内容失败:', error)
    return null
  }
}
