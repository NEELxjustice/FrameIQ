import { useCallback, useState, useRef } from 'react'
import { Upload, ImagePlus, X } from 'lucide-react'

export default function UploadBox({ onFileSelect, preview, onClear }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(false)

      const files = e.dataTransfer.files
      if (files && files[0]) {
        const file = files[0]
        if (file.type.startsWith('image/')) {
          onFileSelect(file)
        }
      }
    },
    [onFileSelect]
  )

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) {
      onFileSelect(file)
    }
  }

  if (preview) {
    return (
      <div className="relative group rounded-2xl overflow-hidden gradient-border bg-bg-card">
        <img
          src={preview}
          alt="Upload preview"
          className="w-full max-h-[400px] object-contain bg-black/20"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={onClear}
            className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-error/90 hover:bg-error text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transform scale-90 group-hover:scale-100"
          >
            <X className="w-4 h-4" />
            Remove
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 ${
        isDragging
          ? 'drop-zone-active'
          : 'border-border hover:border-border-hover'
      } bg-bg-card/50 hover:bg-bg-card group`}
    >
      <div className="flex flex-col items-center justify-center py-16 px-8">
        {/* Icon */}
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
            isDragging
              ? 'bg-accent-purple/20'
              : 'bg-bg-surface group-hover:bg-accent-purple/10'
          }`}
        >
          {isDragging ? (
            <ImagePlus className="w-7 h-7 text-accent-purple animate-pulse-glow" />
          ) : (
            <Upload className="w-7 h-7 text-text-muted group-hover:text-accent-purple transition-colors duration-300" />
          )}
        </div>

        {/* Text */}
        <p className="text-text-primary font-semibold text-base mb-2">
          {isDragging ? 'Drop your image here' : 'Drag & drop your image'}
        </p>
        <p className="text-text-muted text-sm mb-5">
          or click to browse files
        </p>

        {/* Supported formats */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {['JPG', 'PNG', 'WEBP', 'HEIC'].map((format) => (
            <span
              key={format}
              className="px-3 py-1 rounded-full text-xs font-medium bg-bg-surface text-text-muted border border-border"
            >
              {format}
            </span>
          ))}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
      />
    </div>
  )
}
