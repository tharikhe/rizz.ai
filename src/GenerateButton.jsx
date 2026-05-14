export default function GenerateButton({ onClick, isGenerating }) {
  return (
    <button
      onClick={onClick}
      disabled={isGenerating}
      className={`
        relative w-full overflow-hidden rounded-xl py-4 px-8 transition-all duration-300 active:scale-[0.98] cursor-pointer
        ${isGenerating 
          ? 'bg-brand/15 cursor-wait text-brand' 
          : 'bg-brand text-white hover:bg-brand/90 hover:shadow-[0_8px_25px_rgba(0,102,255,0.25)]'}
        
        before:absolute before:inset-0 before:rounded-[inherit] 
        before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.7)_50%,transparent_75%,transparent_100%)] 
        before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat 
        before:transition-[background-position_0s_ease] before:duration-1000 
        hover:before:bg-[position:-100%_0,0_0]
        
        group
      `}
    >
      <div className="relative z-10 flex items-center justify-center gap-3">
        <span className={`
          font-mono text-sm uppercase tracking-[0.3em] font-bold transition-all duration-300
          ${isGenerating ? 'opacity-50' : 'opacity-100'}
        `}>
          {isGenerating ? 'generating...' : 'generate rizz'}
        </span>
        {!isGenerating && (
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        )}
        {isGenerating && (
          <div className="w-4 h-4 border-2 border-brand/30 border-t-brand rounded-full animate-spin" />
        )}
      </div>
    </button>
  )
}
