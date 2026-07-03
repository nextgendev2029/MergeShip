'use client'

import { RefreshCw, Sparkles } from 'lucide-react'

function greeting() {
  const h = new Date().getHours()
  if (h < 5) return 'Still coding'
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardHeader({ name, handle, onSync, isSyncing = false, cached }) {
  const display = name || (handle ? `@${handle}` : 'contributor')
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
      <div>
        <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#6E6B63] mb-3 flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-[#FFA657]" />
          Contributor Home
        </div>
        <h1
          className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {greeting()}, <span className="gradient-text">{display}</span>
          <span className="inline-block ml-2" role="img" aria-label="wave">👋</span>
        </h1>
        <p className="mt-2 text-[14px] text-[#8E8B82] max-w-xl">
          Here’s your open-source command center. Ship quests, earn XP, climb levels.
        </p>
      </div>
      <div className="flex items-center gap-3">
        {cached && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#6E6B63]">
            Cached
          </span>
        )}
        <button
          onClick={onSync}
          disabled={isSyncing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[12px] font-bold tracking-wide transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background:
              'rgba(240,136,62,0.1)',
            border: '1px solid rgba(255,166,87,0.35)',
            color: '#FFA657',
          }}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Syncing…' : 'Sync Now'}
        </button>
      </div>
    </div>
  )
}
