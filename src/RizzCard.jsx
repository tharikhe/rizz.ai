import { useState } from 'react'

export default function RizzCard({ rizz, isGenerating, category }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    if (!rizz) return
    const text = `${rizz.setup}\n${rizz.expected_reply}\n${rizz.punchline}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareToWhatsApp = () => {
    if (!rizz) return
    const text = `*You:* ${rizz.setup}\n*Them:* ${rizz.expected_reply}\n*You:* ${rizz.punchline}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  if (!rizz) {
    return (
      <div className="bg-white rounded-2xl border border-black/[0.06] p-12 text-center min-h-[260px] flex flex-col items-center justify-center space-y-4 shadow-sm">
        <div className="text-4xl opacity-30">✨</div>
        <p className="text-dark/25 font-mono text-xs tracking-[0.3em] uppercase">
          tap generate to get your rizz
        </p>
      </div>
    )
  }

  return (
    <div className={`
      relative bg-white rounded-2xl border border-black/[0.06] p-6 md:p-8 min-h-[260px] flex flex-col justify-between
      transition-all duration-500 ease-out shadow-sm
      ${isGenerating ? 'opacity-0 scale-[0.97] blur-sm' : 'opacity-100 scale-100 blur-0'}
    `}>
      {/* Category Badge */}
      <div className="flex items-center justify-between mb-6">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand/5 text-[10px] text-brand font-mono uppercase tracking-wider font-medium">
          {category}
        </span>
        
        <div className="flex gap-1">
          <button 
            onClick={shareToWhatsApp}
            className="p-2 rounded-lg text-dark/15 hover:text-green-600 hover:bg-green-50 transition-all"
            title="Share on WhatsApp"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.626 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </button>
          <button 
            onClick={copyToClipboard}
            className="relative p-2 rounded-lg text-dark/15 hover:text-brand hover:bg-brand/5 transition-all"
          >
            {copied ? (
              <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Conversation Flow */}
      <div className="space-y-5">
        {/* Setup */}
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-7 h-7 mt-0.5 rounded-full bg-brand/10 flex items-center justify-center">
            <span className="text-[9px] font-mono font-bold text-brand">Y</span>
          </div>
          <p className="text-dark font-malayalam text-[17px] leading-relaxed pt-0.5">{rizz.setup}</p>
        </div>
        
        {/* Reply */}
        <div className="flex gap-3 justify-end">
          <p className="text-dark/35 font-malayalam text-sm italic leading-relaxed pt-0.5 text-right">{rizz.expected_reply}</p>
          <div className="flex-shrink-0 w-7 h-7 mt-0.5 rounded-full bg-black/[0.03] flex items-center justify-center">
            <span className="text-[9px] font-mono font-bold text-dark/20">T</span>
          </div>
        </div>

        {/* Punchline */}
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-7 h-7 mt-0.5 rounded-full bg-brand flex items-center justify-center shadow-[0_2px_8px_rgba(0,102,255,0.25)]">
            <span className="text-[9px] font-mono font-bold text-white">Y</span>
          </div>
          <p className="text-brand font-malayalam text-xl md:text-2xl leading-tight font-bold pt-0.5">
            {rizz.punchline}
          </p>
        </div>
      </div>
    </div>
  )
}
