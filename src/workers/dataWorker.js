// Worker to perform search, filter, and sort over 1M deterministic records
const TOTAL_ROWS = 1_000_000
const FIRST = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Jamie', 'Riley', 'Sam', 'Chris', 'Pat']
const LAST = ['Anderson', 'Brown', 'Clark', 'Davis', 'Evans', 'Garcia', 'Harris', 'Johnson', 'Lee', 'Martinez']
const ADDED_BY = ['Admin', 'Bot', 'Alice', 'Bob', 'Carol']

function pad(n, width = 6) {
  return String(n).padStart(width, '0')
}

function pseudoRandom(id) {
  let x = (id * 1664525 + 1013904223) >>> 0
  return () => {
    x = (x * 1664525 + 1013904223) >>> 0
    return x / 0xffffffff
  }
}

function makeRecord(id) {
  const rnd = pseudoRandom(id)
  const first = FIRST[Math.floor(rnd() * FIRST.length)]
  const last = LAST[Math.floor(rnd() * LAST.length)]
  const name = first + ' ' + last
  const phone = `+1 (555) ${pad((id % 10000), 4)}`
  const email = `${first.toLowerCase()}.${last.toLowerCase()}${id % 100}@example.com`
  const score = Math.floor(rnd() * 1000) / 10
  const daysAgo = Math.floor(rnd() * 3650)
  const lastMessageAt = new Date(Date.now() - daysAgo * 24 * 3600 * 1000).toISOString().slice(0, 10)
  const addedBy = ADDED_BY[Math.floor(rnd() * ADDED_BY.length)]
  // derive status for filtering convenience
  const status = (id % 2 === 0) ? 'active' : 'inactive'
  return { id, name, phone, email, score, lastMessageAt, addedBy, avatar: '', status }
}

function matches(record, q, filters) {
  if (q) {
    const low = q.toLowerCase()
    if (!(record.name.toLowerCase().includes(low) || record.email.toLowerCase().includes(low) || record.phone.toLowerCase().includes(low))) return false
  }
  if (filters) {
    if (filters.status && filters.status !== 'all' && record.status !== filters.status) return false
    if (filters.score && filters.score !== 'any') {
      const s = record.score
      if (filters.score === '<50' && !(s < 50)) return false
      if (filters.score === '50-80' && !(s >= 50 && s <= 80)) return false
      if (filters.score === '>80' && !(s > 80)) return false
    }
    if (filters.addedBy && filters.addedBy.length) {
      if (!filters.addedBy.includes(record.addedBy)) return false
    }
  }
  return true
}

self.onmessage = async (e) => {
  const { type, jobId } = e.data
  try {
    if (type === 'search' || type === 'filter') {
      const { query, filters } = e.data
      const q = query ? query.trim().toLowerCase() : ''
      const results = []
      const chunk = 20000
      for (let base = 1; base <= TOTAL_ROWS; base += chunk) {
        const limit = Math.min(TOTAL_ROWS, base + chunk - 1)
        for (let id = base; id <= limit; id++) {
          const rec = makeRecord(id)
          if (matches(rec, q, filters)) results.push(id)
        }
        const pct = Math.round((limit / TOTAL_ROWS) * 100)
        self.postMessage({ type: 'progress', jobId, op: 'search', percent: pct })
        // yield to event loop
        await new Promise((r) => setTimeout(r, 0))
      }
      self.postMessage({ type: 'result', jobId, op: 'search', ids: results })
    } else if (type === 'sort') {
      const { field, dir, ids } = e.data
      let sourceIds = ids || Array.from({ length: TOTAL_ROWS }, (_, i) => i + 1)
      // sort in place
      sourceIds.sort((a, b) => {
        const ra = makeRecord(a)
        const rb = makeRecord(b)
        let va = ra[field]
        let vb = rb[field]
        if (typeof va === 'string') va = va.toLowerCase()
        if (typeof vb === 'string') vb = vb.toLowerCase()
        if (va < vb) return -1 * dir
        if (va > vb) return 1 * dir
        return 0
      })
      self.postMessage({ type: 'result', jobId, op: 'sort', ids: sourceIds })
    }
  } catch (err) {
    self.postMessage({ type: 'error', jobId, message: err.message || String(err) })
  }
}

export {}
