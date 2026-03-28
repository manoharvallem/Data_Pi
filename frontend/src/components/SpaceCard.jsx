import { useNavigate } from 'react-router-dom'
import { MessageSquare, ArrowRight } from 'lucide-react'

export default function SpaceCard({ space }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/spaces/${space.id}`)}
      className="glass glass-hover rounded-2xl p-5 cursor-pointer animate-fade-in group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white truncate group-hover:gradient-text transition-all">
            {space.name}
          </h3>
          {space.description && (
            <p className="text-white/50 text-sm mt-1 line-clamp-2">{space.description}</p>
          )}
        </div>
        <ArrowRight size={18} className="text-white/30 group-hover:text-purple-400 transition-colors shrink-0 mt-1" />
      </div>

      <div className="flex items-center gap-1.5 mt-4 text-white/40 text-sm">
        <MessageSquare size={14} />
        <span>{space.post_count} {space.post_count === 1 ? 'post' : 'posts'}</span>
      </div>
    </div>
  )
}
