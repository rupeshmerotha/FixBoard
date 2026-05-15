import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-zinc-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-zinc-900 rounded-md flex items-center justify-center transition-transform group-hover:scale-105">
                <div className="w-2.5 h-2.5 bg-white rounded-sm" />
              </div>
              <span className="font-bold tracking-widest text-zinc-900 text-lg uppercase">
                FIXBOARD
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-zinc-500 hover:text-zinc-900 text-sm font-medium transition-colors"
            >
              Requests
            </Link>
            <Link 
              href="/new" 
              className="bg-zinc-900 text-white hover:bg-zinc-800 px-3 py-1.5 rounded-md text-sm font-medium transition-all shadow-sm active:scale-95"
            >
              New Request
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
