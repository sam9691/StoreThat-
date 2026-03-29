import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-[#030a14]">
      {/* Left panel - cyberpunk branding */}
      <section className="hidden w-1/2 lg:flex xl:w-2/5 relative overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col justify-center px-16 space-y-10">
          {/* Logo */}
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cyan-400 clip-path-polygon" style={{clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'}} />
              <span className="text-3xl font-bold tracking-[0.3em] text-cyan-400 uppercase">
                Store<span className="text-pink-400">That</span>
              </span>
            </div>
            <div className="h-px bg-gradient-to-r from-cyan-500 via-pink-500 to-transparent w-48" />
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-white leading-tight tracking-wide">
              SECURE YOUR<br />
              <span className="text-cyan-400">FILES</span> IN THE<br />
              <span className="text-pink-400">GRID</span>
            </h1>
            <p className="text-cyan-700 text-lg leading-relaxed">
              Next-gen cloud storage for the digital age. Upload, manage, and share your files with military-grade security.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'STORAGE', value: '2GB' },
              { label: 'ENCRYPTION', value: '256-BIT' },
              { label: 'UPTIME', value: '99.9%' },
              { label: 'LATENCY', value: '<50MS' },
            ].map((stat) => (
              <div key={stat.label} className="border border-cyan-500/20 bg-black/30 p-3 rounded-sm">
                <p className="text-xs text-cyan-700 tracking-widest">{stat.label}</p>
                <p className="text-lg font-bold text-cyan-400 tracking-wider">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Bottom line */}
          <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>
      </section>

      {/* Right panel - auth form */}
      <section className="flex flex-1 flex-col items-center justify-center bg-[#030a14] p-4 py-10 lg:p-10 relative">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        {/* Mobile logo */}
        <div className="mb-10 lg:hidden relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-cyan-400" style={{clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'}} />
            <span className="text-2xl font-bold tracking-[0.3em] text-cyan-400 uppercase">
              Store<span className="text-pink-400">That</span>
            </span>
          </div>
        </div>
        <div className="relative z-10 w-full flex justify-center">
          {children}
        </div>
      </section>
    </div>
  );
};

export default Layout;
