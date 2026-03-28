import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Send, Loader2, MessageSquare } from 'lucide-react'
import Navbar from '../components/Navbar'
import PostCard from '../components/PostCard'
import { getSpace, createPost } from '../api'

export default function Space() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [space, setSpace] = useState(null)
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [content, setContent] = useState('')
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getSpace(id).then(setSpace).catch(() => navigate('/')).finally(() => setLoading(false))
  }, [id])

  async function handlePost(e) {
    e.preventDefault()
    if (!name.trim() || !content.trim()) return
    setError('')
    setPosting(true)
    try {
      const post = await createPost(id, { author_name: name.trim(), content: content.trim() })
      setSpace(prev => ({ ...prev, posts: [post, ...prev.posts], post_count: prev.post_count + 1 }))
      setContent('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to post')
    } finally {
      setPosting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <Loader2 size={32} className="text-purple-400 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="relative max-w-2xl mx-auto px-6 py-10">
        {/* Back + header */}
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 text-sm">
          <ArrowLeft size={16} /> Back to spaces
        </button>

        <div className="glass rounded-2xl p-6 mb-8">
          <h1 className="text-3xl font-extrabold gradient-text">{space.name}</h1>
          {space.description && <p className="text-white/50 mt-2">{space.description}</p>}
          <div className="flex items-center gap-1.5 mt-4 text-white/30 text-sm">
            <MessageSquare size={14} />
            <span>{space.post_count} {space.post_count === 1 ? 'post' : 'posts'}</span>
          </div>
        </div>

        {/* Post form */}
        <div className="glass rounded-2xl p-5 mb-8">
          <h2 className="text-white/70 font-semibold text-sm mb-4">Post your thought</h2>
          <form onSubmit={handlePost} className="space-y-3">
            <input
              className="input-field"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={100}
              required
            />
            <textarea
              className="input-field resize-none"
              placeholder="What's on your mind?"
              rows={4}
              value={content}
              onChange={e => setContent(e.target.value)}
              maxLength={1000}
              required
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <div className="flex justify-between items-center">
              <span className="text-white/20 text-xs">{content.length}/1000</span>
              <button
                type="submit"
                disabled={posting || !name.trim() || !content.trim()}
                className="btn-primary flex items-center gap-2 disabled:opacity-50"
              >
                {posting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {posting ? 'Posting…' : 'Post'}
              </button>
            </div>
          </form>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {space.posts.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <p className="text-white/30">No posts yet. Start the conversation!</p>
            </div>
          ) : (
            space.posts.map(post => <PostCard key={post.id} post={post} />)
          )}
        </div>
      </main>
    </div>
  )
}
