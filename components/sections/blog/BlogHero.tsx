'use client'

export function BlogHero() {
  return (
    <section className="pt-40 pb-14 px-5 md:px-8" style={{ background: '#070B18' }}>
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <div className="lg:col-span-5 hero-anim">
          <span className="block text-[12px] font-bold uppercase tracking-[0.1em] mb-5" style={{ color: '#C0384C' }}>
            Our Blog
          </span>

          <h1
            className="font-display font-extrabold mb-6"
            style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.6rem)', lineHeight: '1.1', letterSpacing: '-0.04em', color: '#F4F1EC' }}
          >
            Insights That<br />
            Inspire <span style={{ color: '#C0384C' }}>Growth</span>
          </h1>

          <p className="mb-9 max-w-md" style={{ fontSize: '16px', lineHeight: '1.65', color: '#9AA5BD' }}>
            Explore expert tips, strategies and industry insights to grow your business and stay ahead of the competition.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#posts"
              className="flex items-center gap-3 rounded-full text-white text-[13px] font-bold pl-7 pr-2 py-2 transition-transform hover:scale-[1.02]"
              style={{ background: '#8C1C2B', boxShadow: '0 20px 40px -14px rgba(140,28,43,0.45)' }}
            >
              Explore Topics
              <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.22)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </span>
            </a>

            <a
              href="#newsletter"
              className="flex items-center gap-3 rounded-full bg-surface text-[13px] font-bold px-7 py-3.5 border transition-transform hover:scale-[1.02]"
              style={{ borderColor: '#E3E8F0', color: '#0F1E3D', boxShadow: '0 10px 30px -18px rgba(0,0,0,0.35)' }}
            >
              Join Our Newsletter
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0F1E3D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 6-10 7L2 6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 hero-anim-fade" style={{ animationDelay: '0.15s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/blog/hero-illustration-cut.png" alt="Alvis blog insights" className="w-full h-auto" loading="eager" fetchPriority="high" decoding="async" />
        </div>
      </div>
    </section>
  )
}
