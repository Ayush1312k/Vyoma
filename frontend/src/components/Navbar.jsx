import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Users,
  User,
  ChevronDown,
  Menu,
  X,
  MessageSquare,
  Briefcase,
  Award,
  Bell,
  ArrowLeftRight,
  Settings,
  ShoppingBag,
  Home as HomeIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config';

const MORPH_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activePanel, setActivePanel] = useState(null); // null | 'notifications' | 'profile' | 'mobile'
  const location = useLocation();
  const { user, toggleViewMode } = useAuth();
  const isEmployer = user?.accountType === 'employer';
  const [notifications, setNotifications] = useState([]);
  const navRef = useRef(null);

  useEffect(() => {
    fetch(`${API_URL}/api/notifications`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('da_token')}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.notifications) setNotifications(data.notifications);
      })
      .catch(() => {});
  }, []);

  const handleReadNotifications = () => {
    if (notifications.some((n) => !n.read)) {
      fetch(`${API_URL}/api/notifications/read`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('da_token')}` },
      }).catch(() => {});
      setNotifications(notifications.map((n) => ({ ...n, read: true })));
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActivePanel(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePanel(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const togglePanel = (panel) => {
    setActivePanel((prev) => {
      const next = prev === panel ? null : panel;
      if (next === 'notifications') handleReadNotifications();
      return next;
    });
  };

  const navItems = [
    { to: '/', label: 'Home', icon: HomeIcon, iconColor: 'text-zinc-300' },
    { to: '/projects', label: 'Live Rooms', icon: Code2, iconColor: 'text-sky-400' },
    { to: '/hall-of-fame', label: 'Hall of Fame', icon: Award, iconColor: 'text-amber-400' },
    { to: '/marketplace', label: 'Marketplace', icon: ShoppingBag, iconColor: 'text-emerald-400' },
    { to: '/create', label: 'Workspace', icon: Code2, iconColor: 'text-purple-400' },
    { to: '/chat', label: 'Messages', icon: MessageSquare, iconColor: 'text-emerald-400' },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isExpanded = activePanel !== null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none flex justify-center px-3 sm:px-5 pt-3">
      <motion.nav
        ref={navRef}
        layout
        transition={MORPH_SPRING}
        aria-label="Main navigation"
        className={`pointer-events-auto bg-[#0a0a0a] border transition-colors duration-200 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
          isExpanded
            ? 'w-full max-w-[680px] rounded-[26px] border-white/20'
            : scrolled
              ? 'w-auto max-w-[calc(100vw-1.5rem)] rounded-full border-white/20'
              : 'w-auto max-w-[calc(100vw-1.5rem)] rounded-full border-white/12'
        }`}
      >
        {/* Top Compact Morph Bar */}
        <motion.div
          layout="position"
          transition={MORPH_SPRING}
          className={`flex items-center justify-between gap-2 sm:gap-3 ${
            isExpanded ? 'px-4 py-3 border-b border-white/10' : 'px-3 sm:px-4 py-1.5'
          }`}
        >
          {/* Left: Original Vyoma Brand Logo */}
          <Link
            to="/"
            onClick={() => setActivePanel(null)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 group shrink-0 whitespace-nowrap"
          >
            <span className="logo-dot-cyan" title="Live Ecosystem" />
            <div className="w-6 h-6 flex items-center justify-center relative shrink-0">
              <img
                src="/logo-mark-cyan.png"
                alt="Vyoma Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(14,165,233,0.4)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">Vyoma</span>
          </Link>

          {/* Center: Desktop Morphing Pill Links */}
          {!isExpanded && (
            <div className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setActivePanel(null)}
                    className={`relative px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                      isActive ? 'text-black font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="morph-nav-pill"
                        transition={MORPH_SPRING}
                        className="absolute inset-0 bg-white rounded-full"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right: Action Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {!isExpanded && (
              <>
                <button
                  onClick={toggleViewMode}
                  className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium text-zinc-300 border border-white/10 bg-[#111111] hover:border-white/25 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                  title="Toggle between Developer and Employer perspective"
                >
                  <ArrowLeftRight size={12} className="text-zinc-400" />
                  <span>{isEmployer ? 'Employer' : 'Developer'}</span>
                </button>

                <Link
                  to="/hire"
                  onClick={() => setActivePanel(null)}
                  className={`hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    location.pathname === '/hire'
                      ? 'bg-white text-black'
                      : 'bg-zinc-100 text-black hover:bg-white'
                  }`}
                >
                  {isEmployer ? 'Hire Talent' : 'Talent Network'}
                </Link>
              </>
            )}

            {/* Notifications Toggle */}
            <button
              onClick={() => togglePanel('notifications')}
              className={`w-8 h-8 rounded-full relative flex items-center justify-center border transition-colors cursor-pointer ${
                activePanel === 'notifications'
                  ? 'bg-white text-black border-white'
                  : 'bg-[#111111] text-zinc-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell size={14} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
              )}
            </button>

            {/* Profile Toggle */}
            <button
              onClick={() => togglePanel('profile')}
              aria-label="User menu"
              aria-expanded={activePanel === 'profile'}
              className={`py-1 pl-1 pr-2.5 rounded-full flex items-center gap-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                activePanel === 'profile'
                  ? 'bg-white text-black border-white'
                  : 'bg-[#111111] text-zinc-200 border-white/10 hover:border-white/25'
              }`}
            >
              <div className="w-6 h-6 rounded-full overflow-hidden border border-white/20 shrink-0">
                <img
                  src={user?.profile_photo || '/ayush_profile.jpg'}
                  alt="Profile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="hidden sm:inline text-xs font-semibold">
                {user?.name?.split(' ')[0] || 'Ayush'}
              </span>
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${
                  activePanel === 'profile' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => togglePanel('mobile')}
              aria-label="Toggle mobile menu"
              aria-expanded={activePanel === 'mobile'}
              className={`lg:hidden w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                activePanel === 'mobile'
                  ? 'bg-white text-black border-white'
                  : 'bg-[#111111] text-zinc-200 border-white/10 hover:border-white/25'
              }`}
            >
              {activePanel === 'mobile' ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </motion.div>

        {/* Morphed Expanded Body */}
        <AnimatePresence mode="wait">
          {activePanel === 'notifications' && (
            <motion.div
              key="panel-notifications"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="p-4 max-h-[65vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Notifications
                </h3>
                <button
                  onClick={() => setActivePanel(null)}
                  className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
              <div className="space-y-2">
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-xs text-zinc-400 border border-white/5 rounded-2xl bg-[#111111]">
                    Welcome to Vyoma! You are logged in as Ayush Kumar.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-2xl border ${
                        !n.read
                          ? 'bg-sky-500/10 border-sky-500/20'
                          : 'bg-[#111111] border-white/5'
                      }`}
                    >
                      <p className="text-xs text-zinc-200">{n.message}</p>
                      <span className="text-[10px] text-zinc-500 mt-1 block">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {activePanel === 'profile' && (
            <motion.div
              key="panel-profile"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="p-4 max-h-[75vh] overflow-y-auto space-y-3"
            >
              {/* Profile Header */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#111111] border border-white/10">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl overflow-hidden border border-white/15 shrink-0">
                    <img
                      src={user?.profile_photo || '/ayush_profile.jpg'}
                      alt="Profile"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {user?.name || 'Ayush Kumar'}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">
                      {user?.email || 'kumarayush1312@gmail.com'}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-full border shrink-0 ${
                    isEmployer
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                      : 'bg-sky-500/10 text-sky-300 border-sky-500/25'
                  }`}
                >
                  {isEmployer ? 'Employer' : 'Developer'}
                </span>
              </div>

              {/* View Switcher */}
              <button
                onClick={() => {
                  toggleViewMode();
                  setActivePanel(null);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium text-white bg-[#111111] hover:bg-[#171717] border border-white/10 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <ArrowLeftRight size={14} className="text-zinc-400" />
                  Switch to {isEmployer ? 'Developer' : 'Employer'} View
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 font-mono text-zinc-300">
                  Switch
                </span>
              </button>

              {/* Quick Navigation Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                <Link
                  to="/profile"
                  onClick={() => setActivePanel(null)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-zinc-200 hover:text-white hover:bg-[#151515] border border-white/5 transition-colors"
                >
                  <User size={14} className="text-sky-400" /> My Profile
                </Link>
                <Link
                  to="/profile?settings=true"
                  onClick={() => setActivePanel(null)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-zinc-200 hover:text-white hover:bg-[#151515] border border-white/5 transition-colors"
                >
                  <Settings size={14} className="text-zinc-400" /> Settings
                </Link>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setActivePanel(null)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-[#151515] border border-white/5 transition-colors"
                    >
                      <Icon size={14} className={item.iconColor} /> {item.label}
                    </Link>
                  );
                })}
                <Link
                  to="/hire"
                  onClick={() => setActivePanel(null)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-[#151515] border border-white/5 transition-colors"
                >
                  {isEmployer ? (
                    <Briefcase size={14} className="text-amber-400" />
                  ) : (
                    <Users size={14} className="text-amber-400" />
                  )}
                  {isEmployer ? 'Hire Talent' : 'Talent Network'}
                </Link>
              </div>
            </motion.div>
          )}

          {activePanel === 'mobile' && (
            <motion.div
              key="panel-mobile"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="p-4 max-h-[75vh] overflow-y-auto space-y-2 lg:hidden"
            >
              <button
                onClick={() => {
                  toggleViewMode();
                  setActivePanel(null);
                }}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-medium text-white bg-[#111111] border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeftRight size={14} className="text-zinc-400" />
                Switch to {isEmployer ? 'Developer' : 'Employer'} View
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setActivePanel(null)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-2 border transition-colors ${
                        isActive
                          ? 'bg-white text-black border-white font-semibold'
                          : 'bg-[#111111] text-zinc-200 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <Icon size={14} className={isActive ? 'text-black' : item.iconColor} />
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  to="/hire"
                  onClick={() => setActivePanel(null)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-2 border transition-colors ${
                    location.pathname === '/hire'
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-[#111111] text-zinc-200 border-white/10 hover:border-white/25'
                  }`}
                >
                  <Users size={14} className={location.pathname === '/hire' ? 'text-black' : 'text-amber-400'} />
                  {isEmployer ? 'Hire Talent' : 'Talent Network'}
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setActivePanel(null)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-2 border transition-colors ${
                    location.pathname === '/profile'
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-[#111111] text-zinc-200 border-white/10 hover:border-white/25'
                  }`}
                >
                  <User size={14} className={location.pathname === '/profile' ? 'text-black' : 'text-sky-400'} />
                  My Profile
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default Navbar;
