import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Sarkari<span className="text-yellow-400">Raftaar</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 font-medium">
          <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link href="/latest-jobs" className="hover:text-yellow-400 transition">Latest Jobs</Link>
          <Link href="/results" className="hover:text-yellow-400 transition">Results</Link>
          
          {/* New GK Quiz Button (Scrolls down) */}
          <Link href="/#gk-quiz" className="bg-yellow-500 text-black px-4 py-1.5 rounded-full font-bold hover:bg-yellow-400 transition animate-pulse">
            🧠 GK Quiz
          </Link>
        </div>

        {/* Mobile Menu Icon (Dummy) */}
        <div className="md:hidden">
          <button className="text-yellow-400 font-bold">☰</button>
        </div>
      </div>
    </nav>
  );
}