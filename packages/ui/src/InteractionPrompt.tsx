'use client'

interface InteractionPromptProps {
  label: string
  visible: boolean
}

export function InteractionPrompt({ label, visible }: InteractionPromptProps) {
  if (!visible) return null

  return (
    <div className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-full bg-brand-primary/90 px-6 py-3 text-white backdrop-blur-sm">
        <kbd className="rounded bg-brand-accent px-2 py-1 text-sm font-bold">E</kbd>
        <span className="text-sm font-medium">{label}</span>
      </div>
    </div>
  )
}
