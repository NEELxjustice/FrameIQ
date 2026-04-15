import { Link } from 'react-router-dom'
import { Upload, Sparkles, BarChart3, Zap, ArrowRight, Camera, Eye, Star } from 'lucide-react'

const features = [
  {
    icon: Upload,
    title: 'Upload Instantly',
    description: 'Drag & drop any photo format. We handle JPG, PNG, WEBP, and HEIC.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Critique',
    description: 'Get detailed feedback on composition, lighting, color, and more in seconds.',
  },
  {
    icon: BarChart3,
    title: 'Track Progress',
    description: 'Monitor your scores over time and see how your photography improves.',
  },
]

const stats = [
  { value: '50K+', label: 'Photos Analyzed' },
  { value: '4.9', label: 'User Rating' },
  { value: '< 5s', label: 'Analysis Time' },
]

export default function LandingPage() {
  return (
    <div className="page-enter">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
        {/* Ambient glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-purple/8 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-blue/8 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24 pb-20">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-purple/30 bg-accent-purple/5 mb-8">
            <Sparkles className="w-3.5 h-3.5 text-accent-purple" />
            <span className="text-xs font-medium text-accent-purple">AI-Powered Photo Intelligence</span>
          </div>

          {/* Title */}
          <h1 className="animate-fade-in-up-delay-1 text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Turn Your Photos
            <br />
            Into <span className="gradient-text">Feedback</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up-delay-2 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your work. Get AI critique. Improve faster.
            <br className="hidden md:block" />
            Professional-grade photography analysis in seconds.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              id="hero-upload-btn"
              className="btn-gradient px-8 py-4 rounded-xl text-base font-semibold flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              <span>Upload Image</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#features"
              className="px-8 py-4 rounded-xl text-base font-medium text-text-secondary border border-border hover:border-border-hover hover:bg-bg-card/50 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Eye className="w-4 h-4" />
              See How It Works
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up-delay-4 mt-16 flex items-center justify-center gap-8 md:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="gradient-text">FrameIQ</span> Works
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Three simple steps to elevate your photography game
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="group relative p-8 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition-all duration-300 gradient-border hover:-translate-y-1"
                >
                  {/* Step number */}
                  <div className="absolute top-6 right-6 text-5xl font-black text-bg-surface select-none">
                    {i + 1}
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 flex items-center justify-center mb-5 group-hover:from-accent-purple/20 group-hover:to-accent-blue/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-accent-purple" />
                  </div>

                  <h3 className="text-lg font-bold text-text-primary mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== SOCIAL PROOF ===== */}
      <section className="py-24 px-6 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
            ))}
          </div>
          <blockquote className="text-xl md:text-2xl font-medium text-text-primary leading-relaxed mb-6">
            "FrameIQ helped me identify composition issues I'd been blind to for years.
            My portfolio improved dramatically in just two weeks."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-text-primary">Alex Rivera</p>
              <p className="text-xs text-text-muted">Professional Photographer</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER CTA ===== */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center p-12 rounded-3xl bg-gradient-to-br from-accent-purple/5 to-accent-blue/5 border border-accent-purple/10 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent-purple/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <Zap className="w-10 h-10 text-accent-purple mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Level Up?
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              Join thousands of photographers who use FrameIQ to sharpen their skills every day.
            </p>
            <Link
              to="/dashboard"
              className="btn-gradient inline-flex items-center gap-3 px-8 py-4 rounded-xl text-base font-semibold"
            >
              <span>Start Analyzing</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border/30 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
              <Camera className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold">FrameIQ</span>
          </div>
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} FrameIQ. Built with AI.
          </p>
        </div>
      </footer>
    </div>
  )
}
