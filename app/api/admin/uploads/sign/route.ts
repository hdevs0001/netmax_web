import { createHash } from 'node:crypto'
import { adminRoute, HttpError, json } from '@/lib/server/http'

export const POST = (req: Request) =>
  adminRoute(req, async () => {
    const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: secret } = process.env
    if (!cloudName || !apiKey || !secret) throw new HttpError(503, 'Image uploads are not configured yet')
    // Every parameter here is signed, so the browser cannot change folder, formats or size cap.
    const params: Record<string, string> = {
      allowed_formats: 'jpg,jpeg,png,webp,avif,gif',
      folder: 'netmax/blog',
      timestamp: String(Math.floor(Date.now() / 1000)),
      transformation: 'c_limit,w_2400,h_2400',
    }
    const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&')
    const signature = createHash('sha1').update(toSign + secret).digest('hex')
    return json({ cloudName, fields: { ...params, api_key: apiKey, signature } })
  })
