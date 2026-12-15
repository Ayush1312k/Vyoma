import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Users,
  User,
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

const MORPH_TRANSITION = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1],
};
const COLLAPSED_WIDTH = 56;
const COLLAPSED_HEIGHT = 36;

const Navbar = () => {
  const [activePanel, setActivePanel] = useState(null); // null | 'menu' | 'notifications'
  const [headerHidden, setHeaderHidden] = useState(false);
  const [expandedWidth, setExpandedWidth] = useState(400);
  const [expandedHeight, setExpandedHeight] = useState(420);
  const location = useLocation();
  const { user, toggleViewMode } = useAuth();
  const isEmployer = user?.accountType === 'employer';
  const [notifications, setNotifications] = useState([]);
  const navRef = useRef(null);
  const contentRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (activePanel !== null) {
        setHeaderHidden(false);
      } else if (y > 40 && y > lastScrollY.current) {
        setHeaderHidden(true);
      } else if (y < lastScrollY.current || y <= 20) {
        setHeaderHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePanel]);

  useEffect(() => {
    const updateWidth = () => {
      setExpandedWidth(Math.min(400, window.innerWidth - 32));
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (!activePanel || !contentRef.current) return;
    const measure = () => {
      if (contentRef.current) {
        const maxH = Math.floor(window.innerHeight * 0.78);
        setExpandedHeight(Math.min(contentRef.current.scrollHeight + 44, maxH));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(contentRef.current);
    return () => ro.disconnect();
  }, [activePanel, expandedWidth, notifications.length]);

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

  const toggleMenu = () => {
    setActivePanel((prev) => (prev ? null : 'menu'));
  };

  const openNotifications = () => {
    handleReadNotifications();
    setActivePanel('notifications');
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
    <motion.header
      initial={false}
      animate={{
        y: headerHidden && !isExpanded ? -76 : 0,
        opacity: headerHidden && !isExpanded ? 0 : 1,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between pointer-events-none"
    >
      {/* Top-Left: Brand Logo */}
      <Link
        to="/"
        onClick={() => setActivePanel(null)}
        className="pointer-events-auto flex items-center gap-2 py-1.5 px-1 group whitespace-nowrap drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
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

      {/* Top-Right: Plain "Menu" text -> Morphing Blurred Menu Panel */}
      <div className="pointer-events-auto relative h-9 flex items-center justify-end" style={{ width: COLLAPSED_WIDTH }}>
        <motion.nav
          ref={navRef}
          aria-label="Main navigation"
          initial={false}
          animate={{
            width: isExpanded ? expandedWidth : COLLAPSED_WIDTH,
            height: isExpanded ? expandedHeight : COLLAPSED_HEIGHT,
            borderRadius: isExpanded ? 22 : 8,
            backgroundColor: isExpanded ? 'rgba(0, 0, 0, 0.45)' : 'rgba(0, 0, 0, 0)',
            borderColor: isExpanded ? 'rgba(255, 255, 255, 0.22)' : 'rgba(255, 255, 255, 0)',
          }}
          transition={MORPH_TRANSITION}
          style={{
            borderWidth: 1,
            borderStyle: 'solid',
            backdropFilter: isExpanded ? 'blur(20px)' : 'none',
            WebkitBackdropFilter: isExpanded ? 'blur(20px)' : 'none',
            boxShadow: isExpanded ? '0 20px 50px rgba(0, 0, 0, 0.45)' : 'none',
          }}
          className="absolute top-0 right-0 z-50 overflow-hidden"
        >
          {/* Top Trigger Row (pinned top-right, never shifts) */}
          <div
            className={`h-9 flex items-center justify-between transition-colors duration-200 ${
              isExpanded ? 'px-4 h-11 border-b border-white/10' : 'px-0'
            }`}
          >
            <span
              className={`text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-opacity duration-200 ${
                isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none w-0 overflow-hidden'
              }`}
            >
              {activePanel === 'notifications' ? 'Notifications' : 'Menu'}
            </span>

            <button
              onClick={toggleMenu}
              aria-label={isExpanded ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isExpanded}
              className={`ml-auto inline-flex items-center justify-end gap-1.5 text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                isExpanded
                  ? 'text-xs text-zinc-200 hover:text-white py-1 px-1'
                  : 'h-9 px-1 text-white hover:text-white/80 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]'
              }`}
            >
              <span>{isExpanded ? 'Close' : 'Menu'}</span>
              {isExpanded && <X size={13} />}
              {!isExpanded && unreadCount > 0 && (
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
              )}
            </button>
          </div>

          {/* Fixed-width Inner Body (prevents text reflow during width morph) */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                key="morph-body"
                ref={contentRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: expandedWidth - 2 }}
                className="overflow-y-auto max-h-[calc(78vh-44px)]"
              >
                {activePanel === 'menu' ? (
                  <div className="p-4 space-y-3">
                    {/* Profile & Quick Actions */}
                    <div className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-white/[0.06] border border-white/10">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl overflow-hidden border border-white/15 shrink-0">
                          <img
                            src={user?.profile_photo || '/ayush_profile.jpg'}
                            alt="Profile"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">
                            {user?.name || 'Ayush Kumar'}
                          </p>
                          <p className="text-[11px] text-zinc-300 truncate">
                            {user?.email || 'kumarayush1312@gmail.com'}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={openNotifications}
                        className="relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium text-zinc-100 bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 transition-colors shrink-0 cursor-pointer"
                      >
                        <Bell size={12} className="text-zinc-200" />
                        <span>Alerts</span>
                        {unreadCount > 0 && (
                          <span className="px-1.5 rounded-full bg-sky-500 text-black text-[10px] font-bold">
                            {unreadCount}
                          </span>
                        )}
                      </button>
                    </div>

                    {/* View Switcher */}
                    <button
                      onClick={() => {
                        toggleViewMode();
                        setActivePanel(null);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <ArrowLeftRight size={13} className="text-zinc-300" />
                        Switch to {isEmployer ? 'Developer' : 'Employer'} View
                      </span>
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                          isEmployer
                            ? 'bg-amber-500/15 text-amber-200 border-amber-400/30'
                            : 'bg-sky-500/15 text-sky-200 border-sky-400/30'
                        }`}
                      >
                        {isEmployer ? 'Employer' : 'Developer'}
                      </span>
                    </button>

                    {/* Navigation Grid */}
                    <div className="grid grid-cols-2 gap-1.5">
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setActivePanel(null)}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium border transition-colors ${
                              isActive
                                ? 'bg-white text-black border-white font-semibold'
                                : 'bg-white/[0.06] text-zinc-100 hover:text-white hover:bg-white/[0.12] border-white/10'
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
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium border transition-colors ${
                          location.pathname === '/hire'
                            ? 'bg-white text-black border-white font-semibold'
                            : 'bg-white/[0.06] text-zinc-100 hover:text-white hover:bg-white/[0.12] border-white/10'
                        }`}
                      >
                        {isEmployer ? (
                          <Briefcase
                            size={14}
                            className={location.pathname === '/hire' ? 'text-black' : 'text-amber-400'}
                          />
                        ) : (
                          <Users
                            size={14}
                            className={location.pathname === '/hire' ? 'text-black' : 'text-amber-400'}
                          />
                        )}
                        {isEmployer ? 'Hire Talent' : 'Talent Network'}
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setActivePanel(null)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium border transition-colors ${
                          location.pathname === '/profile' && !location.search.includes('settings=true')
                            ? 'bg-white text-black border-white font-semibold'
                            : 'bg-white/[0.06] text-zinc-100 hover:text-white hover:bg-white/[0.12] border-white/10'
                        }`}
                      >
                        <User
                          size={14}
                          className={
                            location.pathname === '/profile' && !location.search.includes('settings=true')
                              ? 'text-black'
                              : 'text-sky-400'
                          }
                        />
                        My Profile
                      </Link>
                      <Link
                        to="/profile?settings=true"
                        onClick={() => setActivePanel(null)}
                        className="col-span-2 flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium bg-white/[0.06] text-zinc-100 hover:text-white hover:bg-white/[0.12] border border-white/10 transition-colors"
                      >
                        <Settings size={14} className="text-zinc-300" />
                        Settings
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 max-h-[65vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-zinc-300">Recent Alerts</span>
                      <button
                        onClick={() => setActivePanel('menu')}
                        className="text-xs text-zinc-200 hover:text-white cursor-pointer"
                      >
                        Back to Menu
                      </button>
                    </div>
                    <div className="space-y-2">
                      {notifications.length === 0 ? (
                        <div className="text-center py-6 text-xs text-zinc-300 border border-white/10 rounded-2xl bg-white/[0.06]">
                          Welcome to Vyoma! You are logged in as Ayush Kumar.
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-3 rounded-2xl border ${
                              !n.read
                                ? 'bg-sky-500/15 border-sky-400/25'
                                : 'bg-white/[0.06] border-white/10'
                            }`}
                          >
                            <p className="text-xs text-zinc-100">{n.message}</p>
                            <span className="text-[10px] text-zinc-400 mt-1 block">
                              {new Date(n.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
