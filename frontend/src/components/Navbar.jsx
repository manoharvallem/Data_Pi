import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">DataPi</span>
        </Link>
        <span className="text-white/40 text-sm">Share your thoughts</span>
      </div>
    </nav>
  )
}
