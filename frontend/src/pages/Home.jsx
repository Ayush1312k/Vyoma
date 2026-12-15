import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, ShoppingBag, Users } from 'lucide-react';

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

const Home = () => {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center px-5 sm:px-8 py-16 sm:py-24 text-[#f5f3ef] selection:bg-[#e7dfd3] selection:text-black">
      <div aria-hidden="true" className="home-grain-backdrop" />

      <div className="w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h1 className="text-4xl sm:text-6xl md:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.06] text-[#faf8f5] mb-6">
            Build and ship together on Vyoma.
          </h1>

          <p className="text-base sm:text-lg text-[#d4cfc7] max-w-xl mx-auto leading-relaxed mb-10">
            Multiplayer workspaces, sandboxed execution, WebRTC voice channels, and a project marketplace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#f5f2ec] text-black text-sm font-medium hover:bg-white transition-colors"
            >
              Explore Live Rooms <ArrowRight size={15} />
            </Link>
            <Link
              to="/create"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-white/20 bg-black/50 text-[#f5f2ec] text-sm font-medium hover:border-white/40 hover:bg-black/75 transition-colors"
            >
              Launch Workspace
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group p-5 rounded-2xl border border-white/10 bg-black/35 hover:bg-black/55 hover:border-white/25 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon size={17} className="text-[#dfd6c7] group-hover:text-white transition-colors" />
                  <ArrowRight
                    size={14}
                    className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <h2 className="text-sm font-semibold text-[#faf8f5] mb-1">{item.title}</h2>
                <p className="text-xs text-[#c7c2ba] leading-relaxed">{item.description}</p>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
