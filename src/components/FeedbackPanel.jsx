import { ThumbsUp, ThumbsDown, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

function FeedbackSection({ title, items, icon: Icon, iconColor, iconBg }) {
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="rounded-xl bg-bg-surface border border-border overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-bg-card/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${iconColor}`} />
          </div>
          <span className="text-sm font-semibold text-text-primary">{title}</span>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-bg-card text-text-muted">
            {items.length}
          </span>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-text-muted" />
        ) : (
          <ChevronDown className="w-4 h-4 text-text-muted" />
        )}
      </button>

      {expanded && (
        <div className="px-5 pb-4 space-y-2.5">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg bg-bg-card/50 hover:bg-bg-card transition-colors"
            >
              <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${iconColor.replace('text-', 'bg-')}`} />
              <p className="text-sm text-text-secondary leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function FeedbackPanel({ feedback }) {
  if (!feedback) return null

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
        <MessageSquare className="w-5 h-5 text-accent-purple" />
        AI Analysis
      </h2>

      <FeedbackSection
        title="Strengths"
        items={feedback.strengths || []}
        icon={ThumbsUp}
        iconColor="text-success"
        iconBg="bg-success/10"
      />

      <FeedbackSection
        title="Areas to Improve"
        items={feedback.weaknesses || []}
        icon={ThumbsDown}
        iconColor="text-warning"
        iconBg="bg-warning/10"
      />

      {/* Overall Summary */}
      {feedback.summary && (
        <div className="rounded-xl bg-gradient-to-br from-accent-purple/5 to-accent-blue/5 border border-accent-purple/20 p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-2">Summary</h3>
          <p className="text-sm text-text-secondary leading-relaxed">{feedback.summary}</p>
        </div>
      )}
    </div>
  )
}
