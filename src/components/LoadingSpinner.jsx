import { Loader2 } from 'lucide-react'

export default function LoadingSpinner({ message = 'Analyzing image...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animated rings */}
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-accent-purple/20 animate-ping" />
        <div className="absolute inset-2 rounded-full border-2 border-accent-blue/30 animate-ping" style={{ animationDelay: '0.3s' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-accent-purple animate-spin-slow" />
        </div>
      </div>

      <p className="text-text-primary font-semibold text-base mb-1">{message}</p>
      <p className="text-text-muted text-sm">This may take a few seconds</p>

      {/* Progress dots */}
      <div className="flex items-center gap-1.5 mt-5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-accent-purple"
            style={{
              animation: 'pulse-glow 1.5s ease-in-out infinite',
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
