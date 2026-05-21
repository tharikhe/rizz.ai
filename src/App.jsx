import RizzGenerator from './RizzGenerator'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-brand/[0.03] blur-[100px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-brand/[0.03] blur-[100px] rounded-full" />
      </div>

      {/* Hero / Title Section */}
      <header className="pt-16 pb-6 px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/5 border border-brand/10 mb-6">
          <div className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-brand font-medium">400+ lines loaded</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-dark tracking-tight font-mono">
          Rizz<span className="text-brand">.ai</span>
        </h1>
        <p className="mt-3 text-dark/40 text-sm font-mono tracking-wide">
          your wingman for the DMs 💬
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-xl mx-auto px-6 pb-12 relative z-10">
        <RizzGenerator />
      </main>

      {/* Minimal Footer */}
      <footer className="py-6 text-center border-t border-black/[0.04] relative z-10">
        <p className="text-[10px] text-dark/20 font-mono uppercase tracking-[0.4em]">
          made with ❤️ by rizz.ai
        </p>
      </footer>
    </div>
  )
}

export default App
