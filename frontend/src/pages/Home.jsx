import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, ShoppingBag, Users, Terminal, Award, Eye } from 'lucide-react';

const QUICK_LINKS = [
  {
    to: '/projects',
    icon: Code2,
    title: 'Live Rooms',
    description: 'Join real-time collaborative coding sessions with voice.',
  },
  {
    to: '/marketplace',
    icon: ShoppingBag,
    title: 'Marketplace',
    description: 'Discover and acquire completed engineering builds.',
  },
  {
    to: '/hire',
    icon: Users,
    title: 'Talent Network',
    description: 'Connect with verified builders and engineering teams.',
  },
];

const ABOUT_PILLARS = [
  {
    icon: Code2,
    title: 'Multi-Cursor Workspaces',
    description: 'Collaborate in real time with up to 4 engineers in shared Monaco editor rooms with live file trees and instant sync.',
  },
  {
    icon: Terminal,
    title: 'Sandboxed Execution & Voice',
    description: 'Run JavaScript and Python in isolated server sandboxes while talking directly over built-in peer-to-peer WebRTC audio.',
  },
  {
    icon: Award,
    title: 'Marketplace & Hall of Fame',
    description: 'Ship finished builds to the Marketplace for fixed-price sale or live auctions, with permanent contributor credits.',
  },
  {
    icon: Eye,
    title: 'Developer & Employer Views',
    description: 'Switch perspectives anytime to explore active coding rooms, inspect talent pipelines, or send direct project invites.',
  },
];

const Home = () => {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center px-5 sm:px-8 py-16 sm:py-24 text-[#f5f3ef] selection:bg-[#e7dfd3] selection:text-black">
      <div className="w-full max-w-4xl mx-auto space-y-20">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h1 className="text-4xl sm:text-6xl md:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.06] text-[#faf8f5] mb-6 drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
            Build and ship together on Vyoma.
          </h1>

          <p className="text-base sm:text-lg text-[#ebe6de] max-w-xl mx-auto leading-relaxed mb-10 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
            Multiplayer workspaces, sandboxed execution, WebRTC voice channels, and a project marketplace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#f5f2ec] text-black text-sm font-medium hover:bg-white transition-colors shadow-lg"
            >
              Explore Live Rooms <ArrowRight size={15} />
            </Link>
            <Link
              to="/create"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-white/20 bg-black/30 backdrop-blur-xl text-[#f5f2ec] text-sm font-medium hover:border-white/40 hover:bg-black/45 transition-colors"
            >
              Launch Workspace
            </Link>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group p-5 rounded-2xl border border-white/15 bg-black/30 backdrop-blur-xl hover:bg-black/45 hover:border-white/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon size={17} className="text-[#e7dfd3] group-hover:text-white transition-colors" />
                  <ArrowRight
                    size={14}
                    className="text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <h2 className="text-sm font-semibold text-[#faf8f5] mb-1">{item.title}</h2>
                <p className="text-xs text-[#d6d0c7] leading-relaxed">{item.description}</p>
              </Link>
            );
          })}
        </motion.div>

        {/* About Vyoma */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-8 rounded-3xl border border-white/15 bg-black/30 backdrop-blur-xl space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#dfd6c7] mb-1.5">
                About Vyoma
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#faf8f5]">
                One space to collaborate, execute, and ship.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#d6d0c7] max-w-sm leading-relaxed">
              Built for open engineering collaboration—jump straight into live rooms, test code safely, and showcase finished work without friction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-4 rounded-2xl border border-white/10 bg-white/[0.04] space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl border border-white/15 bg-black/30 flex items-center justify-center text-[#e7dfd3]">
                      <Icon size={15} />
                    </div>
                    <h3 className="text-sm font-semibold text-[#faf8f5]">{pillar.title}</h3>
                  </div>
                  <p className="text-xs text-[#d6d0c7] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Home;
