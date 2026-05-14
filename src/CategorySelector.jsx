const CATEGORY_ICONS = {
  'all': '✦',
  'flirty': '💋',
  'wholesome': '🤗',
  'cinema': '🎬',
  'exam season': '📚',
  'food': '🍕',
  'festival': '🎉',
  'savage': '🔥',
  'tech rizz': '💻'
}

export default function CategorySelector({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`
            relative px-3 py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer
            ${active === cat 
              ? 'bg-brand text-white shadow-[0_4px_12px_rgba(0,102,255,0.2)]' 
              : 'bg-black/[0.02] text-dark/40 hover:bg-black/[0.04] hover:text-dark/70 border border-transparent hover:border-black/[0.05]'}
          `}
        >
          <span className="mr-1.5">{CATEGORY_ICONS[cat]}</span>
          {cat}
        </button>
      ))}
    </div>
  )
}
