import { useState, useEffect, useRef } from "react";
import { NavLink, useRouteLoaderData, useSubmit } from "react-router-dom";
import {
  UserCircle2,
  Sun,
  Moon,
  User,
  LogOut,
  Search,
  Users,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  MessageSquareText,
  Settings,
} from "lucide-react";
import ConfirmationModal from "../modals/ConfirmationModal.jsx";
import { desktopNavLinkClass, mobileNavLinkClass } from "../utils/styles";

export default function Header() {
  const user = useRouteLoaderData("root");
  const submit = useSubmit();

  const [isDark, setIsDark] = useState(() => {
    // Check local storage or default to dark (since we want a dark-first theme)
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) return storedTheme === "dark";
    return true;
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const handleThemeEvent = (e) => {
      setIsDark(e.detail === "dark");
    };
    window.addEventListener("theme-changed", handleThemeEvent);
    return () => window.removeEventListener("theme-changed", handleThemeEvent);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        mobileMenuOpen &&
        !e.target.closest(".mobile-menu-container") &&
        !e.target.closest(".burger-menu-btn")
      ) {
        setMobileMenuOpen(false);
        setMobileProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    setMobileMenuOpen(false);
    setMobileProfileOpen(false);
    submit(null, { method: "post", action: "/logout" });
  };

  return (
    <>
      <div className="w-full bg-(--header-bg) border-b border-(--border-normal) top-0 z-20 backdrop-blur-md sticky">
        <header className="h-16 max-w-[1980px] w-[94%] mx-auto justify-between sm:h-[72px] 3xl:h-24 flex items-center">
          <div>
            <NavLink
              to="/"
              className="gap-2 text-xl font-extrabold md:text-2xl 3xl:text-3xl no-underline flex items-center group"
            >
              <span className="bg-clip-text text-transparent bg-linear-to-tr from-(--primary-600) via-(--secondary-500) to-(--primary-400) drop-shadow-[0_2px_10px_rgba(59,130,246,0.3)] transition-[filter,drop-shadow] duration-300 group-hover:drop-shadow-[0_4px_15px_rgba(59,130,246,0.5)]">
                LookSphere
              </span>
            </NavLink>
          </div>

          {/* Theme Toggle & Burger Menu - Mobile Only */}
          <div className="gap-2 lg:hidden flex items-center">
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2 bg-transparent border-none text-(--text-primary) cursor-pointer flex items-center transition-transform active:scale-95"
            >
              <span className="text-xl leading-none">
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </span>
            </button>
            <button
              className="p-2 bg-transparent border-none text-(--text-primary) cursor-pointer flex items-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <nav className="hidden lg:flex lg:gap-6 3xl:gap-8 4xl:gap-10 items-center">
            {user?.role === "admin" && (
              <NavLink
                to="/admin/dashboard"
                className={desktopNavLinkClass}
                style={{ color: "red" }}
              >
                <LayoutDashboard className="w-4.5 h-4.5 3xl:w-5 3xl:h-5 4xl:w-5.5 4xl:h-5.5 transition-transform duration-300 group-hover:scale-110" />{" "}
                Admin
              </NavLink>
            )}
            <NavLink to="/whats-new" className={desktopNavLinkClass}>
              <Sparkles className="w-4.5 h-4.5 3xl:w-5 3xl:h-5 4xl:w-5.5 4xl:h-5.5 transition-transform duration-300 group-hover:scale-110" />
              <div className="relative inline-flex pr-3">
                What's New
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </div>
            </NavLink>
            <NavLink to="/feed" className={desktopNavLinkClass}>
              <ImageIcon className="w-4.5 h-4.5 3xl:w-5 3xl:h-5 4xl:w-5.5 4xl:h-5.5 transition-transform duration-300 group-hover:scale-110" />{" "}
              Feed
            </NavLink>
            <NavLink to="/explore" className={desktopNavLinkClass}>
              <Search className="w-4.5 h-4.5 3xl:w-5 3xl:h-5 4xl:w-5.5 4xl:h-5.5 transition-transform duration-300 group-hover:scale-110" />{" "}
              Explore
            </NavLink>
            <NavLink to="/creators" className={desktopNavLinkClass}>
              <Users className="w-4.5 h-4.5 3xl:w-5 3xl:h-5 4xl:w-5.5 4xl:h-5.5 transition-transform duration-300 group-hover:scale-110" />{" "}
              Creators
            </NavLink>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="bg-transparent border-none cursor-pointer flex items-center p-2 rounded-full text-(--text-primary) transition-[background-color,color,transform] duration-300 hover:bg-(--surface-hover) hover:text-(--primary-500) hover:shadow-md hover:-translate-y-0.5 active:scale-95"
            >
              <span className="text-xl leading-none flex items-center">
                {isDark ? (
                  <Sun className="w-5 h-5 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7" />
                ) : (
                  <Moon className="w-5 h-5 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7" />
                )}
              </span>
            </button>

            {/* Auth: Avatar dropdown OR Login button */}
            {user ? (
              <div ref={dropdownRef} style={{ position: "relative" }}>
                {/* Avatar button */}
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="bg-transparent border-none cursor-pointer p-0 flex items-center rounded-full ring-2 ring-transparent transition-[box-shadow,transform] duration-300 hover:ring-(--primary-500) hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 active:scale-95"
                  aria-label="User menu"
                >
                  {user.profileImage && !imgError ? (
                    <img
                      src={user.profileImage}
                      alt={user.username}
                      onError={() => setImgError(true)}
                      loading="lazy"
                      className="w-[2.1rem] h-[2.1rem] 3xl:w-10 3xl:h-10 4xl:w-12 4xl:h-12 rounded-full object-cover transition-[transform,opacity] duration-300"
                    />
                  ) : (
                    <UserCircle2 className="w-8.5 h-8.5 3xl:w-10 3xl:h-10 4xl:w-12 4xl:h-12 text-(--text-muted) transition-colors duration-300 hover:text-(--primary-500)" />
                  )}
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 0.5rem)",
                      right: 0,
                      minWidth: "10rem",
                      background: "var(--surface-card)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
                      overflow: "hidden",
                      zIndex: 100,
                    }}
                  >
                    <NavLink
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-3 text-sm text-(--text-primary) no-underline bg-transparent cursor-pointer dropdown-item-hover"
                    >
                      <div className="flex items-center gap-2">
                        <User
                          size={16}
                          className="transition-colors duration-300"
                        />{" "}
                        Profile
                      </div>
                    </NavLink>

                    <NavLink
                      to="/my-inquiries"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-3 text-sm text-(--text-primary) no-underline bg-transparent cursor-pointer dropdown-item-hover"
                    >
                      <div className="flex items-center gap-2">
                        <MessageSquareText
                          size={16}
                          className="transition-colors duration-300"
                        />{" "}
                        My Inquiries
                      </div>
                    </NavLink>

                    <NavLink
                      to="/settings"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-3 text-sm text-(--text-primary) no-underline bg-transparent cursor-pointer dropdown-item-hover"
                    >
                      <div className="flex items-center gap-2">
                        <Settings
                          size={16}
                          className="transition-colors duration-300"
                        />{" "}
                        Settings
                      </div>
                    </NavLink>

                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        setShowLogoutModal(true);
                      }}
                      className="block w-full text-left px-4 py-3 text-sm text-(--status-error) bg-transparent border-none border-t border-(--border-color) cursor-pointer transition-all duration-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400 hover:pl-5 group"
                    >
                      <div className="flex items-center gap-2">
                        <LogOut
                          size={16}
                          className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-x-1"
                        />{" "}
                        Logout
                      </div>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <NavLink
                  to="/login"
                  className="btn btn-primary 3xl:text-base 3xl:px-5 3xl:py-2.5 4xl:text-lg 4xl:px-6 4xl:py-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)] hover:text-white hover:bg-blue-500 hover:brightness-110 font-medium"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="btn btn-secondary 3xl:text-base 3xl:px-5 3xl:py-2.5 4xl:text-lg 4xl:px-6 4xl:py-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-500/20 hover:bg-(--surface-hover)"
                >
                  Register
                </NavLink>
              </div>
            )}
          </nav>
        </header>
      </div>

      {/* Mobile Menu — rendered outside the sticky header to avoid backdrop-filter clipping */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-md z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="mobile-menu-container fixed top-0 right-0 bottom-0 w-2/3 max-w-70 bg-(--surface-normal) border-l border-(--border-normal) shadow-2xl z-50 flex flex-col overflow-y-auto liquid-glass">
            <div className="flex flex-col p-4 pt-6 gap-2">
              {/* Close Button */}
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg bg-transparent border-none cursor-pointer text-(--text-muted) hover:text-(--text-primary) hover:bg-(--surface-hover) transition-all duration-200"
                  aria-label="Close menu"
                >
                  <X size={28} />
                </button>
              </div>



              {user?.role === "admin" && (
                <NavLink
                  to="/admin/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileNavLinkClass}
                  style={{ color: "red" }}
                >
                  <LayoutDashboard size={20} className="text-inherit" />{" "}
                  Admin
                </NavLink>
              )}
              <NavLink
                to="/feed"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass}
              >
                <ImageIcon size={20} className="text-inherit" /> Feed
              </NavLink>
              <NavLink
                to="/explore"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass}
              >
                <Search size={20} className="text-inherit" /> Explore
              </NavLink>
              <NavLink
                to="/creators"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass}
              >
                <Users size={20} className="text-inherit" /> Creators
              </NavLink>
              <NavLink
                to="/whats-new"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass}
              >
                <Sparkles size={20} className="text-inherit" />
                <div className="relative inline-flex pr-3">
                  What's New
                  <span className="top-0 w-2 h-2 bg-red-500 rounded-full absolute right-0 animate-pulse"></span>
                </div>
              </NavLink>

              {/* Divider */}
              <div className="my-1 h-px bg-(--border-color)" />

              {/* Auth Section */}
              {user ? (
                <>
                  {/* Profile Row */}
                  <div className="justify-between w-full rounded-lg flex items-center hover:bg-(--surface-hover) transition-colors">
                    <NavLink
                      to="/profile"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileProfileOpen(false);
                      }}
                      className="flex-1 gap-2 p-3 text-(--text-primary) flex items-center no-underline"
                    >
                      {user.profileImage && !imgError ? (
                        <img
                          src={user.profileImage}
                          alt={user.username}
                          onError={() => setImgError(true)}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                      ) : (
                        <UserCircle2
                          size={24}
                          className="text-(--text-muted)"
                        />
                      )}
                      <span>{user.username}</span>
                    </NavLink>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMobileProfileOpen(!mobileProfileOpen);
                      }}
                      className="p-3 bg-transparent border-none text-(--text-primary) justify-center rounded-lg cursor-pointer flex items-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      aria-label="Toggle profile menu"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${mobileProfileOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  {/* Profile Submenu */}
                  {mobileProfileOpen && (
                    <div className="flex-col mt-2 gap-4 overflow-hidden bg-(--surface-input) rounded-xl border border-(--border-normal) ml-6 pl-1 flex">
                      <NavLink
                        to="/profile"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileProfileOpen(false);
                        }}
                        className="gap-3 px-3 pt-3 text-(--text-primary) rounded-lg flex items-center no-underline hover:bg-(--surface-hover) transition-colors"
                      >
                        <User size={18} /> Profile
                      </NavLink>
                      <NavLink
                        to="/my-inquiries"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileProfileOpen(false);
                        }}
                        className="gap-3 px-3 py-2 text-(--text-primary) rounded-lg flex items-center no-underline hover:bg-(--surface-hover) transition-colors"
                      >
                        <MessageSquareText size={18} />
                        My Inquiries
                      </NavLink>
                      <NavLink
                        to="/settings"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileProfileOpen(false);
                        }}
                        className="gap-3 px-3 py-2 text-(--text-primary) rounded-lg flex items-center no-underline hover:bg-(--surface-hover) transition-colors"
                      >
                        <Settings size={18} />
                        Settings
                      </NavLink>
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileProfileOpen(false);
                          setShowLogoutModal(true);
                        }}
                        className="gap-3 px-3 pb-3 rounded-lg bg-transparent border-none text-(--status-error) text-left w-full flex items-center hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <LogOut size={18} /> Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-col gap-2 flex">
                  <NavLink
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-primary text-center"
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-secondary text-center"
                  >
                    Register
                  </NavLink>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <ConfirmationModal
        isOpen={showLogoutModal}
        title="Confirm Logout"
        message="Are you sure you want to log out of your account?"
        confirmText="Logout"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutModal(false)}
      />
    </>
  );
}
