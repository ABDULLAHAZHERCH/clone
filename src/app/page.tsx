import Image from 'next/image'

export default function HomePage() {
  return (
    <main className="w-full">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-zinc-900/70 bg-black/70 backdrop-blur">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="https://ext.same-assets.com/2775165721/3331722402.png" alt="Kiro" width={72} height={18} />
            <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
              <a href="#features" className="hover:text-zinc-200">Features</a>
              <a href="#testimonials" className="hover:text-zinc-200">Testimonials</a>
              <a href="#pricing" className="hover:text-zinc-200">Pricing</a>
              <a href="#faq" className="hover:text-zinc-200">FAQ</a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a className="button-secondary" href="#">Download</a>
            <a className="button-primary" href="#">Get started</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="section gradient-purple">
        <div className="container grid gap-10 md:grid-cols-2 items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-widest text-violet-400">Introducing Kiro</p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight">The AI IDE for prototype to production</h1>
            <p className="text-zinc-400 max-w-xl">Kiro helps you do your best work by bringing structure to AI coding with spec-driven development.</p>
            <div className="flex flex-wrap gap-3">
              <a className="button-primary" href="#">Get started for free</a>
              <a className="button-secondary" href="#features">Why Kiro</a>
            </div>
          </div>
          <div className="card p-3">
            <div className="rounded-xl border border-violet-700/40 bg-zinc-900 p-2">
              <Image src="https://ext.same-assets.com/2775165721/156488443.png" alt="Editor frame" width={900} height={600} className="rounded-lg" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-xs text-zinc-500">
              <div>Collaborate on specs</div>
              <div>Implement with agents</div>
              <div>Stay in control</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature rows */}
      <section id="features" className="section">
        <div className="container grid gap-14">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold">Tame complexity with spec-driven development</h3>
              <p className="text-zinc-400">Turn prompts into clear requirements, system design, and discrete tasks.</p>
            </div>
            <Image src="https://ext.same-assets.com/2775165721/3721197879.png" alt="Spec UI" width={700} height={500} className="rounded-xl border border-zinc-800" />
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Image src="https://ext.same-assets.com/2775165721/3655534222.png" alt="Chat" width={700} height={500} className="rounded-xl border border-zinc-800 order-2 md:order-1" />
            <div className="space-y-3 order-1 md:order-2">
              <h3 className="text-2xl font-semibold">Automate tasks with agent hooks</h3>
              <p className="text-zinc-400">Delegate tasks to background agents that trigger on events like file save.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold">More context, less repetition</h3>
              <p className="text-zinc-400">With specs, steering, and smart context management, implement complex features in fewer shots.</p>
            </div>
            <Image src="https://ext.same-assets.com/2775165721/1598146933.png" alt="Context" width={700} height={500} className="rounded-xl border border-zinc-800" />
          </div>
        </div>
      </section>

      {/* Everything grid */}
      <section className="section bg-zinc-950">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-8">Everything you need</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {title:'Strap in with autopilot mode',img:'https://ext.same-assets.com/2775165721/2924381407.png'},
              {title:'Your code, your rules',img:'https://ext.same-assets.com/2775165721/719927778.png'},
              {title:'Powered by the state of the art',img:'https://ext.same-assets.com/2775165721/886883546.png'},
              {title:'Compatible with VS Code',img:'https://ext.same-assets.com/2775165721/1238158350.png'},
              {title:'Show, don\'t tell',img:'https://ext.same-assets.com/2775165721/1598146933.png'},
              {title:'Witness the magic with code diffs',img:'https://ext.same-assets.com/2775165721/156488443.png'},
            ].map((card)=> (
              <div key={card.title} className="card p-5">
                <Image src={card.img} alt="" width={700} height={500} className="rounded-lg border border-zinc-800" />
                <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                <p className="text-sm text-zinc-400">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section">
        <div className="container">
          <h2 className="text-3xl font-semibold mb-8">Trusted by engineers worldwide</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {name:'Vivek Velso',img:'https://ext.same-assets.com/2775165721/3421854357.png'},
              {name:'Farah Abdirahman',img:'https://ext.same-assets.com/2775165721/1137365866.png'},
              {name:'Ihor Sasovets',img:'https://ext.same-assets.com/2775165721/3483850846.png'},
            ].map((t)=> (
              <div key={t.name} className="card p-5 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Image src={t.img} alt="" width={40} height={40} className="rounded-full" />
                  <div className="text-sm">
                    <div className="font-medium">{t.name}</div>
                    <div className="text-zinc-500">Engineer</div>
                  </div>
                </div>
                <p className="text-sm text-zinc-300">I’ve been blown away by Kiro’s capabilities. The agentic experience is transformative.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="section">
        <div className="container card p-10 text-center">
          <h2 className="text-3xl font-semibold">Build something real in minutes</h2>
          <p className="mt-2 text-zinc-400">Get started for free. No credit card required.</p>
          <div className="mt-6 flex justify-center gap-3">
            <a className="button-primary" href="#">Join waitlist</a>
            <a className="button-secondary" href="#">Read the docs</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 text-sm text-zinc-500">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
          <Image src="https://ext.same-assets.com/2775165721/3331722402.png" alt="Kiro" width={96} height={24} />
          <div className="flex gap-6">
            <a href="#">Docs</a>
            <a href="#">Changelog</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
