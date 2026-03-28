import { useState } from 'react'
import { X } from 'lucide-react'
import { createSpace } from '../api'

export default function CreateSpaceModal({ onClose, onCreated }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const space = await createSpace({ name: name.trim(), description: description.trim() || undefined })
      onCreated(space)
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="glass rounded-2xl p-6 w-full max-w-md relative animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold gradient-text">Create a Space</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-white/60 text-sm mb-1.5 block">Space name *</label>
            <input
              className="input-field"
              placeholder="e.g. Morning Thoughts"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={100}
              required
            />
          </div>
          <div>
            <label className="text-white/60 text-sm mb-1.5 block">Description (optional)</label>
            <textarea
              className="input-field resize-none"
              placeholder="What's this space about?"
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              maxLength={500}
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button type="submit" disabled={loading || !name.trim()} className="btn-primary flex-1 disabled:opacity-50">
              {loading ? 'Creating…' : 'Create Space'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
