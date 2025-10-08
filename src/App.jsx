import React, { useEffect, useRef, useState, useMemo } from 'react'
import './App.css'
import taskImage from '../media/DT FE Task.png'
import logoImg from '../media/Doubletick Logo.png'
import filterIcon from '../media/test_Filter.svg'
import searchIcon from '../media/test_Search-3.svg'
import userIcon from '../media/test_user-3 3.svg'

// Configuration
const TOTAL_ROWS = 1_000_000
const ROW_HEIGHT = 48 // px
const BUFFER_ROWS = 10 // rows rendered above/below viewport
const PAGE_SIZE = 30 // logical page size requested

// small sample data for deterministic generation
const FIRST = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Jamie', 'Riley', 'Sam', 'Chris', 'Pat']
const LAST = ['Anderson', 'Brown', 'Clark', 'Davis', 'Evans', 'Garcia', 'Harris', 'Johnson', 'Lee', 'Martinez']
const ADDED_BY = ['Admin', 'Bot', 'Alice', 'Bob', 'Carol']

function pad(n, width = 6) {
  return String(n).padStart(width, '0')
}

// deterministic pseudo-random generator by id (no global state)
function pseudoRandom(id) {
  // simple linear congruential generator seeded by id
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
  const score = Math.floor(rnd() * 1000) / 10 // 0.0 - 99.9
  const daysAgo = Math.floor(rnd() * 3650)
  const lastMessageAt = new Date(Date.now() - daysAgo * 24 * 3600 * 1000).toISOString().slice(0, 10)
  const addedBy = ADDED_BY[Math.floor(rnd() * ADDED_BY.length)]
  const avatar = `https://api.dicebear.com/6.x/identicon/svg?seed=${encodeURIComponent(name + id)}`
  return { id, name, phone, email, score, lastMessageAt, addedBy, avatar }
}

function useDebounced(value, delay = 250) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return v
}

export default function App() {
  // worker setup
  const workerRef = useRef(null)
  const jobSeq = useRef(0)
  useEffect(()=>{
    // create worker using blob so it works with ESM environment
    const workerUrl = new URL('./workers/dataWorker.js', import.meta.url)
    const w = new Worker(workerUrl, { type: 'module' })
    workerRef.current = w
    w.onmessage = (ev) => {
      const msg = ev.data
      if (msg.type === 'progress') {
        if (msg.jobId === jobSeq.current) setFilterProgress(msg.percent)
      } else if (msg.type === 'result') {
        if (msg.jobId !== jobSeq.current) return // stale
        if (msg.op === 'search') {
          setFilteredIds(msg.ids)
          setIsFiltering(false)
          setFilterProgress(100)
        } else if (msg.op === 'sort') {
          setFilteredIds(msg.ids)
          setIsFiltering(false)
          setFilterProgress(100)
        }
      } else if (msg.type === 'error') {
        console.error('Worker error', msg.message)
        setIsFiltering(false)
      }
    }
    return ()=>{
      w.terminate()
    }
  }, [])
  const containerRef = useRef(null)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounced(search, 250)
  const [isFiltering, setIsFiltering] = useState(false)
  const [filterProgress, setFilterProgress] = useState(0)
  const [filteredIds, setFilteredIds] = useState(null) // null => not filtering, otherwise array of ids
  const [sortField, setSortField] = useState(null)
  const [sortDir, setSortDir] = useState(1) // 1 asc, -1 desc
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState({
    status: 'all',
    score: 'any',
    addedBy: []
  })

  // viewport state
  const [viewportHeight, setViewportHeight] = useState(600)
  const [scrollTop, setScrollTop] = useState(0)

  useEffect(() => {
    function onResize() {
      const h = containerRef.current ? containerRef.current.clientHeight : 600
      setViewportHeight(h)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    function onScroll() {
      setScrollTop(el.scrollTop)
    }
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const totalRows = filteredIds ? filteredIds.length : TOTAL_ROWS

  const visibleCount = Math.ceil(viewportHeight / ROW_HEIGHT) + BUFFER_ROWS * 2
  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER_ROWS)
  const endIndex = Math.min(totalRows, startIndex + visibleCount)

  // helper to get id at logical position (when filtered use filteredIds)
  const getIdAt = (pos) => (filteredIds ? filteredIds[pos] : pos + 1)

  // handle search (scans all records in chunks to avoid freezing)
  useEffect(() => {
    // use worker to perform searching/filtering
    const q = debouncedSearch.trim()
    const filters = selectedFilters
    if (!q && (!filters || (filters.status==='all' && filters.score==='any' && (!filters.addedBy || filters.addedBy.length===0)))) {
      setFilteredIds(null)
      setIsFiltering(false)
      setFilterProgress(0)
      return
    }
    if (!workerRef.current) return
    const jobId = ++jobSeq.current
    setIsFiltering(true)
    setFilterProgress(0)
    workerRef.current.postMessage({ type: 'search', jobId, query: q, filters })
    // no cleanup required here other than job id increment to mark stale
  }, [debouncedSearch, selectedFilters])

  // sorting: triggers when user clicks header
  async function applySort(field) {
    // toggle
    let dir = 1
    if (sortField === field) dir = -sortDir
    setSortField(field)
    setSortDir(dir)
    // send sort request to worker
    if (!workerRef.current) return
    const jobId = ++jobSeq.current
    setIsFiltering(true)
    setFilterProgress(0)
    workerRef.current.postMessage({ type: 'sort', jobId, field, dir, ids: filteredIds })
  }

  function toggleFilterOption(group, value) {
    setSelectedFilters((prev) => {
      if (group === 'addedBy') {
        const exists = prev.addedBy.includes(value)
        return { ...prev, addedBy: exists ? prev.addedBy.filter((v)=>v!==value) : [...prev.addedBy, value] }
      }
      return { ...prev, [group]: value }
    })
  }

  function resetFilters() {
    setSelectedFilters({ status: 'all', score: 'any', addedBy: [] })
  }

  const filtersSummary = useMemo(()=>{
    const parts = []
    if (selectedFilters.status && selectedFilters.status!=='all') parts.push(selectedFilters.status)
    if (selectedFilters.score && selectedFilters.score!=='any') parts.push(selectedFilters.score)
    if (selectedFilters.addedBy.length) parts.push(`${selectedFilters.addedBy.length} by`)
    return parts.join(', ') || 'All'
  }, [selectedFilters])

  // compute spacer heights for virtualization
  const paddingTop = startIndex * ROW_HEIGHT
  const paddingBottom = Math.max(0, (totalRows - endIndex) * ROW_HEIGHT)

  const visibleRows = []
  for (let i = startIndex; i < endIndex; i++) {
    const id = getIdAt(i)
    const rec = makeRecord(id)
    visibleRows.push(rec)
  }

  // header sort indicator
  const headerIndicator = (field) => {
    if (sortField !== field) return ''
    return sortDir === 1 ? ' ▲' : ' ▼'
  }

  return (
    <div className="app">
      <div className="hero">
        <img src={logoImg} alt="logo" className="logo-main" />
        <img src={taskImage} alt="task" className="task-image" />
      </div>
      <h2>Customers List — 1,000,000 records (virtualized)</h2>

      <div className="controls">
        <div className="left">
          <div className="filters">
            <div className="filter-wrapper">
              <button className="filter-btn" onClick={()=>setFiltersOpen((s)=>!s)}><img src={filterIcon} alt="f" className="filter-icon"/> Filters ▾</button>
              <div className={`filter-dropdown ${filtersOpen ? 'open':''}`}>
                <div className="filter-section">
                  <div className="filter-title">Status</div>
                  <label><input type="radio" name="status" checked={selectedFilters.status==='all'} onChange={()=>toggleFilterOption('status','all')} /> All</label>
                  <label><input type="radio" name="status" checked={selectedFilters.status==='active'} onChange={()=>toggleFilterOption('status','active')} /> Active</label>
                  <label><input type="radio" name="status" checked={selectedFilters.status==='inactive'} onChange={()=>toggleFilterOption('status','inactive')} /> Inactive</label>
                </div>
                <div className="filter-section">
                  <div className="filter-title">Score</div>
                  <label><input type="radio" name="score" checked={selectedFilters.score==='any'} onChange={()=>toggleFilterOption('score','any')} /> Any</label>
                  <label><input type="radio" name="score" checked={selectedFilters.score==='<50'} onChange={()=>toggleFilterOption('score','<50')} /> &lt; 50</label>
                  <label><input type="radio" name="score" checked={selectedFilters.score==='50-80'} onChange={()=>toggleFilterOption('score','50-80')} /> 50–80</label>
                  <label><input type="radio" name="score" checked={selectedFilters.score==='>80'} onChange={()=>toggleFilterOption('score','>80')} /> &gt; 80</label>
                </div>
                <div className="filter-section">
                  <div className="filter-title">Added By</div>
                  {['Admin','Bot','Alice','Bob','Carol'].map((name)=> (
                    <label key={name}><input type="checkbox" checked={selectedFilters.addedBy.includes(name)} onChange={()=>toggleFilterOption('addedBy',name)} /> {name}</label>
                  ))}
                </div>
                <div className="filter-actions">
                  <button onClick={()=>{setFiltersOpen(false)}} className="btn">Apply</button>
                  <button onClick={resetFilters} className="btn muted">Reset</button>
                </div>
              </div>
            </div>
            <div className="filter-summary">{filtersSummary}</div>
          </div>
          <div className="counts">Total: {totalRows.toLocaleString()}</div>
        </div>
        <div className="right">
          <div className="search-wrap">
            <img src={searchIcon} alt="s" className="search-icon" />
            <input
              className="search"
              placeholder="Search name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="table-viewport" ref={containerRef} style={{ height: '600px' }}>
        <div className="table">
          <div className="table-header">
            <div className="cell id" onClick={() => applySort('id')}>ID{headerIndicator('id')}</div>
            <div className="cell name" onClick={() => applySort('name')}>Name{headerIndicator('name')}</div>
            <div className="cell phone" onClick={() => applySort('phone')}>Phone{headerIndicator('phone')}</div>
            <div className="cell email" onClick={() => applySort('email')}>Email{headerIndicator('email')}</div>
            <div className="cell score" onClick={() => applySort('score')}>Score{headerIndicator('score')}</div>
            <div className="cell last" onClick={() => applySort('lastMessageAt')}>Last Msg{headerIndicator('lastMessageAt')}</div>
            <div className="cell added">Added By</div>
          </div>

          <div style={{ height: paddingTop }} />

          {visibleRows.map((r) => (
            <div className="table-row" key={r.id} style={{ height: ROW_HEIGHT }}>
              <div className="cell id">{r.id}</div>
              <div className="cell name">
                <img src={r.avatar} alt="avatar" className="avatar" onError={(e)=>{e.currentTarget.onerror=null;e.currentTarget.src=userIcon}} />
                <div>{r.name}</div>
              </div>
              <div className="cell phone">{r.phone}</div>
              <div className="cell email">{r.email}</div>
              <div className="cell score">{r.score.toFixed(1)}</div>
              <div className="cell last">{r.lastMessageAt}</div>
              <div className="cell added">{r.addedBy}</div>
            </div>
          ))}

          <div style={{ height: paddingBottom }} />
        </div>
      </div>

      <div className="status-bar">
        {isFiltering ? (
          <div>Processing... {filterProgress}%</div>
        ) : (
          <div>Showing rows {startIndex + 1}–{endIndex} of {totalRows.toLocaleString()}</div>
        )}
      </div>

      <div className="notes">
        <div>Notes: Search scans all 1M records asynchronously (keeps UI responsive).</div>
        <div>Sorting builds an index and may take some time for the full dataset.</div>
      </div>
    </div>
  )
}
