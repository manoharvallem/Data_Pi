import { useEffect, useState } from 'react'
import { Plus, Sparkles, Loader2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import SpaceCard from '../components/SpaceCard'
import CreateSpaceModal from '../components/CreateSpaceModal'
import { getSpaces } from '../api'

export default function Home() {
  const [spaces, setSpaces] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    getSpaces().then(setSpaces).finally(() => setLoading(false))
  }, [])

  function handleCreated(space) {
    setSpaces(prev => [{ ...space, post_count: 0 }, ...prev])
    setShowModal(false)
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="relative max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-purple-300 mb-6">
            <Sparkles size={14} />
            <span>Your thoughts, your space</span>
          </div>
          <h1 className="text-5xl font-extrabold mb-4">
            <span className="gradient-text">Share What</span>
            <br />
            <span className="text-white">Matters to You</span>
          </h1>
          <p className="text-white/50 text-lg max-w-md mx-auto">
            Create a space, pick a name, and start posting. No sign-up needed.
          </p>
          <button className="btn-primary mt-8 text-base px-8 py-3" onClick={() => setShowModal(true)}>
            <span className="flex items-center gap-2"><Plus size={18} /> Create a Space</span>
          </button>
        </div>

        {/* Spaces grid */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-white/70 font-semibold text-sm uppercase tracking-wider">All Spaces</h2>
          <span className="text-white/30 text-sm">{spaces.length} space{spaces.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={32} className="text-purple-400 animate-spin" />
          </div>
        ) : spaces.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <p className="text-white/30 text-lg">No spaces yet. Be the first to create one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {spaces.map(space => <SpaceCard key={space.id} space={space} />)}
          </div>
        )}
      </main>

      {showModal && <CreateSpaceModal onClose={() => setShowModal(false)} onCreated={handleCreated} />}
    </div>
  )
}
