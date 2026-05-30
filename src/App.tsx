export default function ICUValueNavigator() {
  const kpis = [
    {
      title: '28-day ACM',
      value: '19%',
      subtitle: 'SUL-DUR strategy',
      trend: 'Lower mortality'
    },
    {
      title: 'ICU LOS',
      value: '↓ 7d',
      subtitle: 'Potential reduction',
      trend: 'Resource optimization'
    },
    {
      title: 'AKI Risk',
      value: '13%',
      subtitle: 'Lower nephrotoxicity',
      trend: 'RRT risk reduction'
    },
    {
      title: 'Guideline',
      value: 'IDSA',
      subtitle: '2024 preferred pathway',
      trend: 'Evidence-based'
    }
  ]

  const evidence = [
    {
      title: 'Clinical Outcomes',
      desc: 'Improved infection control and lower mortality remain the foundation of ICU resource optimization.'
    },
    {
      title: 'Resource Utilization',
      desc: 'Potential reduction in ICU length of stay and ventilator duration may reduce downstream resource burden.'
    },
    {
      title: 'Safety Profile',
      desc: 'Lower AKI risk may help reduce renal replacement therapy utilization.'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-black text-lg tracking-tight">ICU Value Navigator</h1>
            <p className="text-xs text-slate-500">CRAB Value Medical Platform</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
            ICU
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-sm overflow-hidden relative">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold mb-4">
              ICU CRAB Value Care
            </div>

            <h2 className="text-2xl font-black leading-tight mb-3">
              ICU Value Medical Decision Platform
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              From clinical outcomes to downstream resource utilization — a mobile-first HEOR communication tool for ICU CRAB management.
            </p>

            <button className="w-full bg-emerald-500 hover:bg-emerald-600 transition-colors text-white font-bold py-3 rounded-2xl">
              Open Value Dashboard
            </button>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg">Key Metrics</h3>
            <span className="text-xs text-slate-400">Mobile HEOR View</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {kpis.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm"
              >
                <div className="text-xs text-slate-500 font-medium mb-2">
                  {item.title}
                </div>

                <div className="text-3xl font-black tracking-tight mb-2 text-slate-900">
                  {item.value}
                </div>

                <div className="text-xs text-slate-600 mb-1">
                  {item.subtitle}
                </div>

                <div className="text-[11px] text-emerald-600 font-semibold">
                  {item.trend}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-lg">Resource Impact</h3>
              <p className="text-xs text-slate-500 mt-1">
                ICU downstream utilization overview
              </p>
            </div>
            <div className="text-2xl">📊</div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">ICU LOS</span>
                <span className="text-emerald-600 font-bold">Potential ↓</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-emerald-500 rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Ventilator Duration</span>
                <span className="text-cyan-600 font-bold">Optimized</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-cyan-500 rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">AKI / RRT Burden</span>
                <span className="text-indigo-600 font-bold">Potential ↓</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-indigo-500 rounded-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">Evidence Summary</h3>
            <span className="text-xs text-slate-400">IDSA 2024</span>
          </div>

          {evidence.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold shrink-0">
                  {index + 1}
                </div>

                <div>
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-lg">AI Communication Assistant</h3>
              <p className="text-xs text-slate-500 mt-1">
                ICU family & pharmacy committee support
              </p>
            </div>
            <div className="text-2xl">✨</div>
          </div>

          <textarea
            placeholder="例如：肝移植术后 CRAB 感染，家属对 ICU 费用及新药价格焦虑…"
            className="w-full h-28 border border-slate-200 rounded-2xl p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 transition-colors text-white font-bold py-3 rounded-2xl">
            Generate AI Conversation
          </button>
        </section>

        <section className="bg-emerald-50 border border-emerald-100 rounded-3xl p-5">
          <h3 className="font-bold text-emerald-900 mb-3">
            Disclaimer
          </h3>

          <p className="text-sm text-emerald-800 leading-relaxed">
            Resource utilization and economic impact discussions are intended for academic and value communication purposes only. Clinical decisions should be individualized according to patient condition, institutional practice, and local reimbursement policies.
          </p>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50">
        <div className="max-w-md mx-auto grid grid-cols-5 h-16">
          {['Home', 'Evidence', 'TCO', 'AI', 'More'].map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center justify-center text-xs font-medium ${
                index === 0
                  ? 'text-emerald-600'
                  : 'text-slate-500'
              }`}
            >
              <div className="mb-1">
                {index === 0 && '🏠'}
                {index === 1 && '📚'}
                {index === 2 && '📊'}
                {index === 3 && '✨'}
                {index === 4 && '☰'}
              </div>
              {item}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
