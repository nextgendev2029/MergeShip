export default function Topbar({ title, subtitle, right = null }) {
  return (
    <div className="sticky top-14 md:top-0 z-30 backdrop-blur-md bg-[rgba(14,14,13,0.85)] border-b border-[rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between px-4 md:px-8 py-4 md:py-5 gap-4">
        <div>
          <h1
            className="text-2xl md:text-[28px] font-bold text-[#EDEBE4] tracking-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {title}
          </h1>
          {subtitle ? (
            <p className="text-[14px] text-[#A5A299] mt-1">{subtitle}</p>
          ) : null}
        </div>
        {right ? <div className="flex items-center gap-3">{right}</div> : null}
      </div>
    </div>
  )
}
