import { ExternalLink, Play, BookOpen } from 'lucide-react'

function getIcon(type) {
  switch (type) {
    case 'video':
      return Play
    case 'article':
      return BookOpen
    default:
      return ExternalLink
  }
}

export default function RecommendationCard({ recommendations }) {
  if (!recommendations || recommendations.length === 0) return null

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-accent-blue" />
        Recommended Resources
      </h2>

      <div className="grid gap-3">
        {recommendations.map((rec, i) => {
          const Icon = getIcon(rec.type)
          return (
            <a
              key={i}
              href={rec.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-xl bg-bg-card border border-border hover:border-border-hover hover:bg-bg-card-hover transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 flex items-center justify-center flex-shrink-0 group-hover:from-accent-purple/20 group-hover:to-accent-blue/20 transition-colors">
                <Icon className="w-5 h-5 text-accent-purple" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-text-primary group-hover:text-accent-purple transition-colors truncate">
                  {rec.title}
                </h4>
                {rec.description && (
                  <p className="text-xs text-text-muted mt-0.5 truncate">
                    {rec.description}
                  </p>
                )}
              </div>

              {/* Arrow */}
              <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent-blue transition-all flex-shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )
        })}
      </div>
    </div>
  )
}
