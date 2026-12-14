import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Users, User, ChevronDown, Menu, X, MessageSquare, Briefcase, Award, Bell, ArrowLeftRight, Settings, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, toggleViewMode } = useAuth();
  const isEmployer = user?.accountType === 'employer';
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/notifications`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('da_token')}` }
    })
    .then(res => res.json())
    .then(data => {
      if (data.notifications) setNotifications(data.notifications);
    })
    .catch(() => {});
  }, []);

  const handleReadNotifications = () => {
    if (notifications.some(n => !n.read)) {
      fetch(`${API_URL}/api/notifications/read`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('da_token')}` }
      }).catch(() => {});
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-black/85 backdrop-blur-xl border-b border-white/10'
            : 'bg-black/60 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4"
        >
          {/* Left: Vercel-inspired Triangle Mark + Vyoma Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <svg
              aria-hidden="true"
              width="20"
              height="18"
              viewBox="0 0 76 65"
              fill="none"
              className="text-white group-hover:scale-105 transition-transform duration-200"
            >
              <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
            </svg>
            <span className="text-sm font-semibold tracking-tight text-white">
              Vyoma
            </span>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 border border-white/10 rounded-md bg-white/[0.03]">
              DEV
            </span>
          </Link>

          {/* Center: Clean Vercel-style Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-white bg-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Home
            </Link>

            <Link
              to="/projects"
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                location.pathname === '/projects'
                  ? 'text-white bg-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Live Rooms
            </Link>

            <Link
              to="/hall-of-fame"
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                location.pathname === '/hall-of-fame'
                  ? 'text-white bg-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Hall of Fame
            </Link>

            <Link
              to="/marketplace"
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                location.pathname === '/marketplace'
                  ? 'text-white bg-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Marketplace
            </Link>

            <Link
              to="/create"
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                location.pathname === '/create'
                  ? 'text-white bg-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Workspace
            </Link>

            <Link
              to="/chat"
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                location.pathname === '/chat'
                  ? 'text-white bg-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Messages
            </Link>
          </div>

          {/* Right: Monochrome & Liquid Glass Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleViewMode}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-zinc-300 border border-white/10 bg-[#0a0a0a] hover:border-white/25 hover:text-white transition-colors cursor-pointer"
              title="Toggle between Developer and Employer perspective"
            >
              <ArrowLeftRight size={12} className="text-zinc-400" />
              <span>{isEmployer ? 'Employer' : 'Developer'}</span>
            </button>

            <Link
              to="/hire"
              className={`hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                location.pathname === '/hire'
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white text-black hover:bg-zinc-200 font-semibold'
              }`}
            >
              {isEmployer ? 'Hire Talent' : 'Talent Network'}
            </Link>

            {/* Notifications Button */}
            <div className="relative">
              <button 
                onClick={() => { setNotifOpen(!notifOpen); setMenuOpen(false); if (!notifOpen) handleReadNotifications(); }}
                className="apple-liquid-pill !w-9 !h-9 !p-0 rounded-full relative flex items-center justify-center"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell size={15} className="text-gray-200" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-[#0284c7] rounded-full animate-pulse"></span>
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    className="absolute right-0 top-full mt-3 w-[calc(100vw-2rem)] max-w-xs sm:w-72 liquid-glass rounded-3xl overflow-hidden z-50 flex flex-col max-h-[400px] text-white"
                  >
                    <div className="p-4 border-b border-white/10 bg-white/[0.03] shrink-0">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest">Notifications</h3>
                    </div>
                    <div className="overflow-y-auto p-2">
                      {notifications.length === 0 ? (
                        <div className="text-center p-4 text-xs text-gray-400">
                          Welcome to Vyoma! You are logged in as Ayush Kumar.
                        </div>
                      ) : (
                        notifications.map(n => (
                          <div key={n.id} className={`p-3 rounded-2xl mb-1 border border-white/5 ${!n.read ? 'bg-cyan-500/10 border-cyan-500/20' : 'bg-white/[0.03]'}`}>
                            <p className="text-xs text-gray-200">{n.message}</p>
                            <span className="text-[10px] text-gray-400 mt-1 block">
                              {new Date(n.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Section */}
            <div className="relative">
              <button 
                onClick={() => { setMenuOpen(!menuOpen); setNotifOpen(false); setMobileMenuOpen(false); }}
                aria-label="User menu"
                aria-expanded={menuOpen}
                className="apple-liquid-pill !py-1 !pl-1.5 !pr-3 rounded-full flex items-center gap-2"
              >
                <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-300 shadow-inner shrink-0">
                  <img src={user?.profile_photo || '/ayush_profile.jpg'} alt="Profile" className="w-full h-full object-cover object-top" />
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-gray-200">
                  {user?.name?.split(' ')[0] || 'Ayush'}
                </span>
                <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 ${menuOpen ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="absolute right-0 top-full mt-3 w-[calc(100vw-2rem)] max-w-xs sm:w-80 liquid-glass rounded-3xl overflow-hidden z-50 max-h-[calc(100vh-100px)] overflow-y-auto text-white"
                  >
                    {/* User Profile Card Header */}
                    <div className="p-4 border-b border-white/10 bg-white/[0.03]">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/20 shadow-lg shrink-0">
                          <img src={user?.profile_photo || '/ayush_profile.jpg'} alt="Profile" className="w-full h-full object-cover object-top" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-white truncate">{user?.name || 'Ayush Kumar'}</p>
                          <p className="text-xs text-gray-400 truncate">{user?.email || 'kumarayush1312@gmail.com'}</p>
                          <p className="text-[10px] text-cyan-400 font-medium truncate mt-0.5">Vadodara, India</p>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Active Mode</span>
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          isEmployer 
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' 
                            : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                        }`}>
                          {isEmployer ? '💼 Employer' : '💻 Developer'}
                        </span>
                      </div>
                    </div>

                    {/* Menu Action Items */}
                    <div className="p-2 space-y-1">
                      {/* View Switcher Button in Menu */}
                      <button
                        onClick={() => {
                          toggleViewMode();
                          setMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group mb-1.5"
                      >
                        <span className="flex items-center gap-2.5">
                          <ArrowLeftRight size={14} className="text-cyan-400 group-hover:rotate-180 transition-transform duration-300" />
                          <span>Switch to {isEmployer ? 'Developer' : 'Employer'} View</span>
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 font-mono uppercase tracking-wider text-gray-300">
                          Switch
                        </span>
                      </button>

                      {/* 1. My Profile */}
                      <Link 
                        to="/profile" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-200 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <User size={15} className="text-cyan-400" /> My Profile
                      </Link>

                      {/* 2. Settings */}
                      <Link 
                        to="/profile?settings=true" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-200 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Settings size={15} className="text-gray-400" /> Settings
                      </Link>

                      <div className="my-1.5 border-t border-white/10" />

                      {/* 3. Menu Bar Options */}
                      <Link 
                        to="/projects" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Code2 size={15} className="text-blue-400" /> Live Rooms
                      </Link>
                      <Link 
                        to="/hall-of-fame" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Award size={15} className="text-yellow-400" /> Hall of Fame
                      </Link>
                      <Link 
                        to="/marketplace" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <ShoppingBag size={15} className="text-emerald-400" /> Marketplace
                      </Link>
                      <Link 
                        to="/create" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Code2 size={15} className="text-purple-400" /> Workspace
                      </Link>
                      <Link 
                        to="/hire" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {isEmployer ? (
                          <>
                            <Briefcase size={15} className="text-amber-400" /> Hire Talent
                          </>
                        ) : (
                          <>
                            <Users size={15} className="text-amber-400" /> Talent Network
                          </>
                        )}
                      </Link>
                      <Link 
                        to="/chat" 
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <MessageSquare size={15} className="text-emerald-400" /> Messages
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setMenuOpen(false); setNotifOpen(false); }} 
              aria-label="Toggle menu" 
              aria-expanded={mobileMenuOpen} 
              className="apple-liquid-pill lg:hidden !w-9 !h-9 !p-0 rounded-full flex items-center justify-center"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex flex-col justify-start pt-20 px-4">
            {/* Backdrop to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80"
            />
            <motion.div
              initial={{ y: -20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="relative z-10 w-full max-w-sm mx-auto liquid-glass rounded-3xl overflow-hidden max-h-[calc(100vh-100px)] overflow-y-auto p-4 flex flex-col gap-2 apple-nav-font text-white"
            >
              {/* Mobile View Toggle */}
              <button
                onClick={() => {
                  toggleViewMode();
                  setMobileMenuOpen(false);
                }}
                className="apple-liquid-pill w-full py-2.5 text-xs font-semibold text-white text-center flex items-center justify-center gap-2"
              >
                <ArrowLeftRight size={14} className="text-[#0284c7]" />
                Switch to {isEmployer ? 'Developer' : 'Employer'} View
              </button>

              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center ${
                  location.pathname === '/' ? 'active' : ''
                }`}
              >
                Home
              </Link>
              <Link 
                to="/projects" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/projects' ? 'active' : ''
                }`}
              >
                <Code2 size={14} className="text-[#0284c7]" /> Live Rooms
              </Link>
              <Link 
                to="/hall-of-fame" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/hall-of-fame' ? 'active' : ''
                }`}
              >
                <Award size={14} className="text-amber-500" /> Hall of Fame
              </Link>
              <Link 
                to="/marketplace" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/marketplace' ? 'active' : ''
                }`}
              >
                <ShoppingBag size={14} className="text-emerald-400" /> Marketplace
              </Link>
              <Link 
                to="/create" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/create' ? 'active' : ''
                }`}
              >
                <Code2 size={14} className="text-purple-600" /> Workspace
              </Link>
              <Link 
                to="/hire" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/hire' ? 'active' : ''
                }`}
              >
                {isEmployer ? <Briefcase size={14} className="text-amber-600" /> : <Users size={14} className="text-amber-600" />}
                {isEmployer ? 'Hire Talent' : 'Talent Network'}
              </Link>
              <Link 
                to="/chat" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/chat' ? 'active' : ''
                }`}
              >
                <MessageSquare size={14} className="text-emerald-600" /> Messages
              </Link>
              <Link 
                to="/profile" 
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-liquid-pill w-full py-2.5 text-center flex items-center justify-center gap-2 ${
                  location.pathname === '/profile' ? 'active' : ''
                }`}
              >
                <User size={14} className="text-[#0284c7]" /> My Profile
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
