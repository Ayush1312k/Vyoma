import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X } from 'lucide-react';
import GithubIcon from './GithubIcon';

export const PrivacyPolicyModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/85"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="relative z-10 w-[calc(100vw-2rem)] max-w-2xl glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Shield size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Privacy Policy</h2>
              <p className="text-xs text-gray-400">Last updated: October 2026 • Vyoma Platform</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 text-sm text-gray-300 leading-relaxed font-sans">
          <div>
            <h3 className="text-base font-semibold text-white mb-2">1. Overview</h3>
            <p>
              Welcome to Vyoma (DevAssembly). We respect your privacy and are committed to protecting your personal data. 
              This policy explains how we handle technical information, code sessions, and collaboration data across our real-time platform.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-2">2. Information We Handle</h3>
            <ul className="list-disc list-inside space-y-1.5 text-gray-400">
              <li><strong className="text-gray-200">Public Profile Data:</strong> Display name, developer bio, social links (GitHub, LinkedIn), skills, and project credits.</li>
              <li><strong className="text-gray-200">Real-Time Workspace Sessions:</strong> Live code changes, multi-cursor positions, and ephemeral chat messages exchanged in collaboration rooms.</li>
              <li><strong className="text-gray-200">Local Device Storage:</strong> We use your browser's local storage exclusively for persisting UI preferences (e.g. view mode switcher, editor themes).</li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-2">3. Zero Payment Processing & Third-Party Sharing</h3>
            <p>
              Vyoma operates as an open collaboration ecosystem. We do not store or process payment card data, and no sensitive payment gateways are integrated. We never sell, lease, or monetize your code or personal information to third parties.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-2">4. WebRTC & Voice Communications</h3>
            <p>
              In-room voice chat is established peer-to-peer using WebRTC protocols. Voice streams are encrypted in transit and are not recorded or archived on our servers.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-2">5. Open Source & Demo Data Notice</h3>
            <p>
              Certain profiles labeled with the <span className="text-amber-400 font-bold">[DEMO]</span> tag are fictitious demonstration profiles generated solely to illustrate platform features, talent discovery, and workspace collaboration.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-2">6. Contact & Data Controller</h3>
            <p>
              For privacy inquiries, questions, or data requests, please contact the developer at:
              <br />
              <span className="text-cyan-400 font-mono text-xs">kumarayush1312@gmail.com</span> • Ayush Kumar, Vadodara, India.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Footer = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="w-full border-t border-white/10 bg-black py-12 sm:py-16 px-4 sm:px-6 relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-2 space-y-4">
              <Link to="/" className="inline-flex items-center gap-2.5 group">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="16"
                  viewBox="0 0 76 65"
                  fill="none"
                  className="text-white"
                >
                  <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
                </svg>
                <span className="text-base font-semibold tracking-tight text-white">
                  Vyoma
                </span>
              </Link>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                Real-time collaborative coding, sandboxed execution, and developer marketplace infrastructure. Built by Ayush Kumar.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-[#0a0a0a] text-xs text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>All systems normal</span>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link to="/projects" className="hover:text-white transition-colors">Live Rooms</Link></li>
                <li><Link to="/create" className="hover:text-white transition-colors">Workspace</Link></li>
                <li><Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
                <li><Link to="/hall-of-fame" className="hover:text-white transition-colors">Hall of Fame</Link></li>
              </ul>
            </div>

            {/* Network & Legal */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Ecosystem</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link to="/hire" className="hover:text-white transition-colors">Talent Network</Link></li>
                <li><Link to="/chat" className="hover:text-white transition-colors">Messages</Link></li>
                <li>
                  <button
                    onClick={() => setPrivacyOpen(true)}
                    className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Shield size={13} className="text-zinc-400" /> Privacy Policy
                  </button>
                </li>
                <li>
                  <a
                    href="https://github.com/Ayush1312k"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <GithubIcon size={14} /> GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} Vyoma (DevAssembly). All rights reserved.</p>
            <p>Vadodara, India • Real-Time Collaborative Engineering</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {privacyOpen && (
          <PrivacyPolicyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;
