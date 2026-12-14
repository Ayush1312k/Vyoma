import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code2, Terminal, Mic, Briefcase, Users, Award, Globe, Lock, ArrowRight, Eye, ShoppingBag, Cpu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const GridCrosshair = ({ position }) => (
  <span
    aria-hidden="true"
    className={`hidden md:flex items-center justify-center w-5 h-5 text-zinc-500 font-mono text-xs select-none pointer-events-none absolute ${position} z-20`}
  >
    +
  </span>
);

const BentoFeature = ({ icon: Icon, title, description, badge }) => (
  <div className="group p-7 sm:p-8 border-b border-white/10 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 bg-black hover:bg-[#0a0a0a] transition-colors flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="w-9 h-9 rounded-lg border border-white/10 bg-[#0a0a0a] flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/25 transition-colors">
          <Icon size={18} />
        </div>
        {badge && (
          <span className="text-[11px] font-mono text-zinc-400 border border-white/10 px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-base font-semibold tracking-tight text-white mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
    </div>
  </div>
);

const Home = () => {
  const { user, toggleViewMode } = useAuth();
  const isEmployer = user?.accountType === 'employer';

  return (
    <div className="min-h-screen bg-transparent text-[#ededed] selection:bg-white selection:text-black px-0 sm:px-6">
      <div className="max-w-[1080px] mx-auto border-x border-white/10 bg-black/40 relative">
        <GridCrosshair position="-top-2.5 -left-2.5" />
        <GridCrosshair position="-top-2.5 -right-2.5" />

        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/10 px-5 sm:px-12 pt-16 pb-16 sm:pt-24 sm:pb-20">
          {/* Subtle Vercel Grid + Conic Prism Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 vercel-grid-bg opacity-60 pointer-events-none"
            style={{ maskImage: 'radial-gradient(ellipse 75% 65% at 50% 30%, black 35%, transparent 100%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-10 w-[520px] h-[280px] vercel-prism-glow opacity-35 pointer-events-none rounded-full"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative z-10 text-center max-w-3xl mx-auto"
          >
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-[#0a0a0a]/90 text-xs text-zinc-300 hover:border-white/30 hover:text-white transition-colors mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Project Marketplace &amp; Live Auctions are now open</span>
              <ArrowRight size={12} className="text-zinc-400" />
            </Link>

            <h1 className="text-4xl sm:text-6xl md:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.05] text-white mb-6">
              Build and ship together on the real-time developer cloud.
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-9">
              Vyoma gives engineering teams multiplayer Monaco workspaces, sandboxed code execution, WebRTC voice channels, and an integrated talent &amp; project marketplace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
              <Link
                to="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                <svg aria-hidden="true" width="13" height="12" viewBox="0 0 76 65" fill="none">
                  <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
                </svg>
                Explore Live Rooms
              </Link>
              <Link
                to="/create"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-[#0a0a0a] text-white text-sm font-medium hover:border-white/30 hover:bg-[#111111] transition-colors"
              >
                Launch Workspace
              </Link>
              <button
                onClick={toggleViewMode}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/10 text-zinc-400 text-sm font-medium hover:text-white hover:border-white/25 transition-colors cursor-pointer"
              >
                <Eye size={15} />
                {isEmployer ? 'Developer View' : 'Employer View'}
              </button>
            </div>
          </motion.div>

          {/* Vercel-Style Live Workspace Preview Window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative z-10 max-w-4xl mx-auto rounded-xl border border-white/15 bg-[#0a0a0a] shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#050505]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                <span className="ml-3 text-xs font-mono text-zinc-400">workspace.js — vyoma-live-room</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.03] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  3 Connected
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="md:col-span-3 p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-6 text-zinc-300">
                <p><span className="text-zinc-500">1</span>  <span className="text-sky-400">import</span> {'{'} createRoom, execute {'}'} <span className="text-sky-400">from</span> <span className="text-emerald-400">&apos;@vyoma/sdk&apos;</span>;</p>
                <p><span className="text-zinc-500">2</span></p>
                <p><span className="text-zinc-500">3</span>  <span className="text-purple-400">const</span> room = <span className="text-sky-400">await</span> createRoom({'{'}</p>
                <p><span className="text-zinc-500">4</span>    collaborators: [<span className="text-emerald-400">&quot;Ayush&quot;</span>, <span className="text-emerald-400">&quot;Sarah&quot;</span>],</p>
                <p><span className="text-zinc-500">5</span>    sandbox: <span className="text-amber-300">&quot;node-20&quot;</span>,</p>
                <p><span className="text-zinc-500">6</span>    voiceChannel: <span className="text-sky-400">true</span></p>
                <p><span className="text-zinc-500">7</span>  {'}'});</p>
                <p><span className="text-zinc-500">8</span>  <span className="text-sky-400">await</span> execute(room.entry);</p>
              </div>
              <div className="md:col-span-2 p-5 sm:p-6 bg-black/50 font-mono text-xs space-y-2.5">
                <div className="text-zinc-500 uppercase tracking-wider text-[10px]">Sandbox Output</div>
                <p className="text-zinc-400">$ vyoma run workspace.js</p>
                <p className="text-emerald-400">✓ Room synced in 12ms</p>
                <p className="text-emerald-400">✓ WebRTC audio mesh ready</p>
                <p className="text-zinc-300">→ Listening on room/proj-realtime-canvas</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Bento Feature Grid */}
        <section className="relative border-b border-white/10">
          <GridCrosshair position="-top-2.5 -left-2.5" />
          <GridCrosshair position="-top-2.5 -right-2.5" />

          <div className="px-5 sm:px-12 py-12 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">Core Platform</p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
                Everything you need to build together.
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Zero sign-in friction. Jump directly into live workspaces, test code in isolated sandboxes, and connect with verified builders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <BentoFeature
              icon={Code2}
              title="Real-Time Workspaces"
              badge="Socket.IO"
              description="Multi-cursor Monaco editing, file tree management, and sub-millisecond synchronization for up to 4 collaborators per room."
            />
            <BentoFeature
              icon={Terminal}
              title="Sandboxed Execution"
              badge="Node & Python"
              description="Run JavaScript and Python directly in isolated server sandboxes with strict timeouts, output caps, and rate limiting."
            />
            <BentoFeature
              icon={Mic}
              title="Built-in Voice Chat"
              badge="WebRTC"
              description="Peer-to-peer audio channels inside every collaboration room without leaving the IDE or installing external tools."
            />
            <BentoFeature
              icon={ShoppingBag}
              title="Project Marketplace"
              badge="Sale & Auction"
              description="List completed personal or team builds for fixed-price purchase or timed live auctions with automatic resolution."
            />
            <BentoFeature
              icon={Briefcase}
              title="Developer & Employer View"
              badge="Dual Mode"
              description="Switch perspectives instantaneously to inspect talent pipelines, filter by domain or city, and send hiring invites."
            />
            <BentoFeature
              icon={Award}
              title="Hall of Fame & Credits"
              badge="Verified"
              description="Every completed project archives its full contributor roster and engineering roles to preserve team attribution."
            />
          </div>
        </section>

        {/* Infrastructure & Scale Section */}
        <section className="relative border-b border-white/10 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          <GridCrosshair position="-top-2.5 -left-2.5" />
          <GridCrosshair position="-top-2.5 -right-2.5" />

          <div className="p-8 sm:p-12 space-y-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">Architecture</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
                Engineered for isolation, speed, and instant access.
              </h2>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-lg border border-white/10 bg-[#0a0a0a] text-zinc-300 shrink-0">
                  <Lock size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Room-Scoped Isolation</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Stateful WebSocket rooms enforce per-file and total storage caps alongside path-traversal sanitization.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-lg border border-white/10 bg-[#0a0a0a] text-zinc-300 shrink-0">
                  <Globe size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Immediate Preview Access</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Explore active rooms, browse the Marketplace, and inspect talent profiles immediately without credential gates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-12 flex items-center justify-center bg-[#050505]">
            <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-zinc-400 flex items-center gap-2">
                  <Cpu size={14} className="text-white" /> Runtime Telemetry
                </span>
                <span className="text-[11px] font-mono text-emerald-400">Healthy</span>
              </div>
              <div className="space-y-3 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-zinc-500">Sync Transport</span>
                  <span className="text-zinc-200">Socket.IO WebSocket</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-zinc-500">Execution Sandbox</span>
                  <span className="text-zinc-200">Node.js / Python 3 (2s cap)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-zinc-500">Audio Mesh</span>
                  <span className="text-zinc-200">Peer-to-Peer WebRTC</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-zinc-500">Database Layer</span>
                  <span className="text-zinc-200">PostgreSQL + JSON Fallback</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="relative px-5 sm:px-12 py-16 sm:py-24 text-center">
          <GridCrosshair position="-top-2.5 -left-2.5" />
          <GridCrosshair position="-top-2.5 -right-2.5" />

          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white mb-4">
            Ready to build?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8">
            Join an active collaboration room, initialize a new workspace, or explore projects on the Marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-colors"
            >
              Explore Live Rooms <ArrowRight size={15} />
            </Link>
            <Link
              to="/hire"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-white/15 bg-[#0a0a0a] text-white text-sm font-medium hover:border-white/30 transition-colors"
            >
              <Users size={15} /> Talent Network
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
