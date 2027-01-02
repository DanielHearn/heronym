// Daily limits, counted in one Durable Object so that every Cloudflare location
// sees the same totals. They reset at midnight UTC, with the free AI allowance.
import { DurableObject } from 'cloudflare:workers'

// A portrait is about 58 Neurons, so 60 a day leaves most of the 10,000 free
// Neurons for text.
const DAILY_LIMITS = {
  text: { visitor: 100, total: Infinity },
  portrait: { visitor: 5, total: 60 },
}

export class Quota extends DurableObject {
  // Counts one request. Returns null if allowed, or which limit was reached.
  async take(visitor, kind) {
    const storage = this.ctx.storage
    const today = new Date().toISOString().slice(0, 10)
    if ((await storage.get('day')) !== today) {
      await storage.deleteAll()
      await storage.put('day', today)
    }

    const visitorKey = `${kind}:${visitor}`
    const totalKey = `${kind}:total`
    const used = (await storage.get(visitorKey)) ?? 0
    const total = (await storage.get(totalKey)) ?? 0
    if (used >= DAILY_LIMITS[kind].visitor) return 'visitor'
    if (total >= DAILY_LIMITS[kind].total) return 'total'

    await storage.put({ [visitorKey]: used + 1, [totalKey]: total + 1 })
    return null
  }
}

// An IPv6 user usually has a whole /64 block, so count the block rather than
// each address in it. The address is hashed so it isn't stored as it is.
export async function visitorId(ip) {
  let network = ip
  if (ip.includes(':') && !ip.includes('.')) {
    const [head, tail = ''] = ip.split('::')
    const start = head ? head.split(':') : []
    const end = tail ? tail.split(':') : []
    const gap = ip.includes('::') ? Array(8 - start.length - end.length).fill('0') : []
    network = [...start, ...gap, ...end].slice(0, 4).join(':')
  }
  const day = new Date().toISOString().slice(0, 10)
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${day}:${network}`))
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('')
}
