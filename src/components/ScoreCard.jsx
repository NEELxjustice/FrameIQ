import { Trophy, TrendingUp, AlertCircle } from 'lucide-react'

function getScoreLevel(score) {
  if (score >= 85) return { label: 'Excellent', color: 'text-success', icon: Trophy, bg: 'bg-success/10' }
  if (score >= 65) return { label: 'Good', color: 'text-accent-blue', icon: TrendingUp, bg: 'bg-accent-blue/10' }
  if (score >= 40) return { label: 'Average', color: 'text-warning', icon: TrendingUp, bg: 'bg-warning/10' }
  return { label: 'Needs Work', color: 'text-error', icon: AlertCircle, bg: 'bg-error/10' }
}

function getScoreGradient(score) {
  if (score >= 85) return 'from-emerald-500 to-green-400'
  if (score >= 65) return 'from-blue-500 to-cyan-400'
  if (score >= 40) return 'from-amber-500 to-yellow-400'
  return 'from-red-500 to-orange-400'
}

export default function ScoreCard({ score, label }) {
  const level = getScoreLevel(score)
  const Icon = level.icon
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="rounded-2xl bg-bg-card border border-border p-6 gradient-border">
      <div className="flex items-center gap-2 mb-5">
        <div className={`w-8 h-8 rounded-lg ${level.bg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${level.color}`} />
        </div>
        <h3 className="text-sm font-semibold text-text-primary">{label || 'Overall Score'}</h3>
      </div>

      {/* Circular Progress */}
      <div className="flex items-center justify-center mb-5">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-bg-surface"
            />
            {/* Progress circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              className={`text-transparent`}
              style={{
                stroke: `url(#scoreGradient)`,
                strokeDasharray: circumference,
                strokeDashoffset: offset,
                transition: 'stroke-dashoffset 1.5s ease-out',
              }}
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-text-primary">{score}</span>
            <span className="text-xs text-text-muted">/100</span>
          </div>
        </div>
      </div>

      {/* Level Badge */}
      <div className="flex items-center justify-center">
        <span
          className={`px-4 py-1.5 rounded-full text-xs font-semibold ${level.color} ${level.bg}`}
        >
          {level.label}
        </span>
      </div>
    </div>
  )
}
