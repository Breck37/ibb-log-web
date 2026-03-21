import { BarbellLogo } from '@/components/BarbellLogo'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-forge-bg px-8">
      <div className="flex flex-col items-center gap-10">
        <BarbellLogo />

        <div className="flex flex-col items-center gap-3">
          <p className="text-xs font-medium uppercase tracking-[3px] text-forge-muted">
            Intent. Build. Become.
          </p>
          <div className="h-px w-8 bg-primary opacity-60" />
          <p className="text-[11px] font-semibold uppercase tracking-[4px] text-forge-muted opacity-50">
            Coming Soon
          </p>
        </div>
      </div>
    </main>
  )
}
