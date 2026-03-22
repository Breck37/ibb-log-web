import { BarbellLogo } from '@/components/BarbellLogo'
import { ComingSoon } from '@/components/ComingSoon'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-forge-bg px-8">
      <div className="flex flex-col items-center gap-10">
        <BarbellLogo />

        <div className="flex flex-col items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-[3px] text-forge-muted">
            Intent. Build. Become.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 mt-6">
          <div className="h-px w-8 bg-primary opacity-40" />
          <ComingSoon />
        </div>

        <a
          href="/privacy"
          className="text-xs text-forge-muted hover:text-forge-text transition-colors"
        >
          Privacy Policy
        </a>
      </div>
    </main>
  )
}
