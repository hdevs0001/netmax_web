import { api } from './api'

export interface Uploaded {
  url: string
  width: number
  height: number
}

export async function uploadImage(file: File): Promise<Uploaded> {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') throw new Error('Choose a JPG, PNG, WebP, AVIF or GIF image')
  if (file.size > 5 * 1024 * 1024) throw new Error('Choose an image smaller than 5 MB')
  const { cloudName, fields } = await api<{ cloudName: string; fields: Record<string, string> }>('/api/admin/uploads/sign', 'POST')
  const body = new FormData()
  Object.entries(fields).forEach(([key, value]) => body.append(key, value))
  body.append('file', file)
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, { method: 'POST', body })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error?.message ?? 'Image upload failed')
  return { url: data.secure_url, width: data.width, height: data.height }
}
