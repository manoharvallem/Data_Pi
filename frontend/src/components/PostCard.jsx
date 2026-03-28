import { User, Clock } from 'lucide-react'

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function PostCard({ post }) {
  return (
    <div className="glass rounded-2xl p-5 animate-slide-up">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shrink-0">
          <User size={14} className="text-white" />
        </div>
        <span className="font-semibold text-white">{post.author_name}</span>
        <span className="text-white/30 text-xs ml-auto flex items-center gap-1">
          <Clock size={11} />
          {timeAgo(post.created_at)}
        </span>
      </div>
      <p className="text-white/80 text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
    </div>
  )
}
