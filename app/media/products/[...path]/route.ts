import { NextResponse, type NextRequest } from 'next/server'

const STORAGE_PUBLIC_PREFIX = '/storage/v1/object/public/products/'
const SAFE_SEGMENT_PATTERN = /^[a-zA-Z0-9._-]+$/
const ONE_YEAR_SECONDS = 31536000

type CacheStorageWithDefault = CacheStorage & {
  default?: Cache
}

function getDefaultEdgeCache(): Cache | null {
  if (typeof caches === 'undefined') return null
  const storage = caches as CacheStorageWithDefault
  return storage.default ?? null
}

function sanitizePathSegments(segments: string[]): string | null {
  if (segments.length === 0) return null
  for (const segment of segments) {
    if (!segment || segment === '.' || segment === '..' || !SAFE_SEGMENT_PATTERN.test(segment)) {
      return null
    }
  }
  return segments.map((segment) => encodeURIComponent(segment)).join('/')
}

async function handleImageRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse | Response> {
  const { path } = await context.params
  const encodedPath = sanitizePathSegments(path)
  if (!encodedPath) {
    return NextResponse.json({ error: 'Invalid image path' }, { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, '')
  if (!supabaseUrl) {
    return NextResponse.json(
      { error: 'Storage origin not configured' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  const edgeCache = getDefaultEdgeCache()
  const cacheKey = new Request(request.url, { method: 'GET' })

  if (edgeCache && request.method === 'GET') {
    const cached = await edgeCache.match(cacheKey)
    if (cached) return cached
  }

  const upstreamUrl = `${supabaseUrl}${STORAGE_PUBLIC_PREFIX}${encodedPath}`
  const upstreamResponse = await fetch(upstreamUrl, {
    method: request.method === 'HEAD' ? 'HEAD' : 'GET',
    headers: { Accept: 'image/webp,image/avif,image/*,*/*;q=0.8' },
  })

  if (!upstreamResponse.ok) {
    return new NextResponse(null, {
      status: upstreamResponse.status === 404 ? 404 : 502,
      headers: { 'Cache-Control': 'no-store' },
    })
  }

  const headers = new Headers()
  headers.set('Content-Type', upstreamResponse.headers.get('Content-Type') ?? 'image/webp')
  headers.set('Cache-Control', `public, max-age=${ONE_YEAR_SECONDS}, immutable`)
  headers.set('X-Content-Type-Options', 'nosniff')

  const etag = upstreamResponse.headers.get('ETag')
  if (etag) headers.set('ETag', etag)
  const contentLength = upstreamResponse.headers.get('Content-Length')
  if (contentLength) headers.set('Content-Length', contentLength)

  if (request.method === 'HEAD') {
    return new NextResponse(null, { status: 200, headers })
  }

  const response = new NextResponse(upstreamResponse.body, { status: 200, headers })

  if (edgeCache) {
    try {
      await edgeCache.put(cacheKey, response.clone())
    } catch {
      // Cache API writes are best-effort; never fail the image response.
    }
  }

  return response
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse | Response> {
  return handleImageRequest(request, context)
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse | Response> {
  return handleImageRequest(request, context)
}
