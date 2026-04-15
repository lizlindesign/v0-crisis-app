"use client"

import { WeightInLogo, WeightInWordmark, WeightInFavicon } from "@/components/weightin-logo"

export default function LogoDemo() {
  return (
    <div className="min-h-screen bg-[#F5F7F5] p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <header>
          <h1 className="text-3xl font-bold text-[#141414] mb-2">WeightIn Logo</h1>
          <p className="text-[#8A8A8A]">Swiss International Style - Bold geometric abstraction with masterful negative space</p>
        </header>

        {/* Primary Logo */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-[#8A8A8A]">PRIMARY LOGO</h2>
          <div className="flex items-end gap-8 p-8 bg-white rounded-2xl border border-[#E4EDE4]">
            <div className="text-center">
              <WeightInLogo size={128} variant="primary" />
              <p className="mt-2 text-xs text-[#8A8A8A]">128px</p>
            </div>
            <div className="text-center">
              <WeightInLogo size={64} variant="primary" />
              <p className="mt-2 text-xs text-[#8A8A8A]">64px</p>
            </div>
            <div className="text-center">
              <WeightInLogo size={48} variant="primary" />
              <p className="mt-2 text-xs text-[#8A8A8A]">48px</p>
            </div>
            <div className="text-center">
              <WeightInLogo size={32} variant="primary" />
              <p className="mt-2 text-xs text-[#8A8A8A]">32px</p>
            </div>
          </div>
        </section>

        {/* Favicon */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-[#8A8A8A]">FAVICON (SIMPLIFIED)</h2>
          <div className="flex items-end gap-8 p-8 bg-white rounded-2xl border border-[#E4EDE4]">
            <div className="text-center">
              <WeightInFavicon size={64} />
              <p className="mt-2 text-xs text-[#8A8A8A]">64px</p>
            </div>
            <div className="text-center">
              <WeightInFavicon size={32} />
              <p className="mt-2 text-xs text-[#8A8A8A]">32px</p>
            </div>
            <div className="text-center">
              <WeightInFavicon size={16} />
              <p className="mt-2 text-xs text-[#8A8A8A]">16px</p>
            </div>
          </div>
        </section>

        {/* Wordmark */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-[#8A8A8A]">WORDMARK</h2>
          <div className="flex flex-col gap-6 p-8 bg-white rounded-2xl border border-[#E4EDE4]">
            <WeightInWordmark size={48} variant="primary" />
            <WeightInWordmark size={32} variant="primary" />
            <WeightInWordmark size={24} variant="primary" />
          </div>
        </section>

        {/* Color Variants */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-[#8A8A8A]">COLOR VARIANTS</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-8 bg-white rounded-2xl border border-[#E4EDE4] flex flex-col items-center gap-4">
              <WeightInLogo size={80} variant="primary" />
              <p className="text-xs font-medium text-[#141414]">Primary</p>
              <p className="text-xs text-[#8A8A8A]">#6DBF67</p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-[#E4EDE4] flex flex-col items-center gap-4">
              <WeightInLogo size={80} variant="mono" />
              <p className="text-xs font-medium text-[#141414]">Mono</p>
              <p className="text-xs text-[#8A8A8A]">#141414</p>
            </div>
            <div className="p-8 bg-[#141414] rounded-2xl flex flex-col items-center gap-4">
              <WeightInLogo size={80} variant="inverse" />
              <p className="text-xs font-medium text-white">Inverse</p>
              <p className="text-xs text-[#8A8A8A]">#FFFFFF</p>
            </div>
          </div>
        </section>

        {/* Scale Demo */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-[#8A8A8A]">SCALE TEST</h2>
          <div className="p-8 bg-white rounded-2xl border border-[#E4EDE4]">
            <div className="flex items-center justify-center">
              <WeightInLogo size={256} variant="primary" />
            </div>
            <p className="text-center mt-4 text-xs text-[#8A8A8A]">256px - Hero size</p>
          </div>
        </section>

        {/* Design Notes */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-[#8A8A8A]">DESIGN NOTES</h2>
          <div className="p-6 bg-white rounded-2xl border border-[#E4EDE4] space-y-3">
            <p className="text-sm text-[#141414]"><strong>Swiss International Style</strong></p>
            <ul className="text-sm text-[#8A8A8A] space-y-2">
              <li>Two thick vertical bars with perfectly round ends</li>
              <li>Horizontal connector floats between, creating negative space</li>
              <li>Implies a crossing/balance point without literal connection</li>
              <li>Perfectly symmetrical, high-end architectural aesthetic</li>
              <li>Scales cleanly from 16px favicon to billboard size</li>
              <li>Single color: #6DBF67 (fresh green) or #141414 (mono)</li>
              <li>No gradients, no shadows - pure geometric form</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
