import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

import { navigation } from "../../data/navigation";

const INITIAL_NAV_STYLE = {
  backgroundColor: "#FFFFFF",
  backdropFilter: "none",
  WebkitBackdropFilter: "none",
};

const SCROLLED_NAV_STYLE = {
  backgroundColor: "rgba(255, 255, 255, 0.60)",
  backdropFilter: "blur(16px) saturate(150%)",
  WebkitBackdropFilter: "blur(16px) saturate(150%)",
};

const MOBILE_DRAWER_GLASS_STYLE = {
  backgroundColor: "rgba(255, 255, 255, 0.88)",
  backdropFilter: "blur(16px) saturate(150%)",
  WebkitBackdropFilter: "blur(16px) saturate(150%)",
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 30 : false
  );
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const dropdownRef = useRef(null);
  const dropdownLinksRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 30;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setAboutOpen(false);
        setMobileMenu(false);
      }
    };

    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setAboutOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setAboutOpen(false);
    setMobileMenu(false);
    setMobileAboutOpen(false);
  };

  const handleDropdownKeyDown = (event, itemIndex) => {
    const links = dropdownLinksRef.current.filter(Boolean);
    if (links.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      links[(itemIndex + 1) % links.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      links[(itemIndex - 1 + links.length) % links.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  return (
    <header
      style={isScrolled ? SCROLLED_NAV_STYLE : INITIAL_NAV_STYLE}
      className="fixed top-0 left-0 right-0 z-50 w-full transition-[background-color,backdrop-filter,-webkit-backdrop-filter] duration-400 ease-out motion-reduce:transition-none"
    >
      <div className="w-full px-5 sm:px-8 lg:px-16 h-[85px] flex items-center justify-between gap-6 bg-transparent">
        {/* Left Brand Logo */}
        <Link
          to="/"
          onClick={closeAllMenus}
          className="shrink-0 flex items-center"
        >
          <img
            src="/images/logo/logo.png"
            alt="Sai Sports India"
            className="w-[155px] xl:w-[180px] h-auto object-contain"
          />
        </Link>

        {/* Right Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-[42px] h-full bg-transparent"
        >
          {navigation.map((item) => {
            const hasDropdown = Boolean(item.children?.length);

            if (hasDropdown) {
              return (
                <div
                  key={item.name}
                  ref={dropdownRef}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setAboutOpen(true)}
                  onMouseLeave={() => setAboutOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setAboutOpen(false);
                    }
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <NavLink
                      to={item.path}
                      onClick={closeAllMenus}
                      className={({ isActive }) =>
                        `relative group py-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 ${
                          isActive || aboutOpen
                            ? "text-[#38834B]"
                            : "text-[#102638] hover:text-[#38834B]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.name}</span>
                          <span
                            className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#38834B] origin-left transition-transform duration-300 ${
                              isActive
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100"
                            }`}
                          />
                        </>
                      )}
                    </NavLink>

                    <button
                      type="button"
                      aria-label="Toggle About Us menu"
                      aria-expanded={aboutOpen}
                      aria-haspopup="menu"
                      onClick={() => setAboutOpen((prev) => !prev)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                          event.preventDefault();
                          setAboutOpen(true);
                          requestAnimationFrame(() => {
                            dropdownLinksRef.current[0]?.focus();
                          });
                        }
                      }}
                      className={`p-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] ${
                        aboutOpen
                          ? "text-[#38834B]"
                          : "text-[#102638] hover:text-[#38834B]"
                      }`}
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          aboutOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* Compact Dropdown Menu */}
                  <div
                    role="menu"
                    aria-label="About Us submenu"
                    className={`absolute top-full left-0 w-[230px] bg-white/95 backdrop-blur-[16px] border-t-2 border-[#38834B] py-2 transition-all duration-200 ease-out motion-reduce:transition-none origin-top ${
                      aboutOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                  >
                    {item.children.map((child, childIdx) => (
                      <NavLink
                        key={child.name}
                        ref={(el) => {
                          dropdownLinksRef.current[childIdx] = el;
                        }}
                        to={child.path}
                        role="menuitem"
                        tabIndex={aboutOpen ? 0 : -1}
                        onClick={closeAllMenus}
                        onKeyDown={(event) =>
                          handleDropdownKeyDown(event, childIdx)
                        }
                        className={({ isActive }) =>
                          `block px-5 py-2.5 text-[15px] font-semibold focus:bg-[#38834B]/10 focus:text-[#38834B] focus:outline-none transition-colors duration-150 ${
                            isActive
                              ? "bg-[#38834B]/10 text-[#38834B]"
                              : "text-[#102638] hover:bg-[#38834B]/10 hover:text-[#38834B]"
                          }`
                        }
                      >
                        {child.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={closeAllMenus}
                className={({ isActive }) =>
                  `relative group py-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-[#38834B]"
                      : "text-[#102638] hover:text-[#38834B]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#38834B] origin-left transition-transform duration-300 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu((prev) => !prev)}
          className="lg:hidden p-2 -mr-2 text-[#102638] hover:text-[#38834B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
        >
          {mobileMenu ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        style={MOBILE_DRAWER_GLASS_STYLE}
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none ${
          mobileMenu
            ? "max-h-[calc(100svh-85px)] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-5 sm:px-8 py-4 max-h-[calc(100svh-85px)] overflow-y-auto overflow-x-hidden"
        >
          {navigation.map((item) => {
            const hasDropdown = Boolean(item.children?.length);

            return (
              <div
                key={item.name}
                className="border-b border-[#10243B]/10 last:border-b-0"
              >
                <div className="flex items-center justify-between py-3.5">
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={closeAllMenus}
                    className={({ isActive }) =>
                      `text-[15px] font-semibold transition-colors duration-200 ${
                        isActive
                          ? "text-[#38834B]"
                          : "text-[#102638] hover:text-[#38834B]"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>

                  {hasDropdown && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.name} submenu`}
                      aria-expanded={mobileAboutOpen}
                      onClick={() => setMobileAboutOpen((prev) => !prev)}
                      className="p-1.5 text-[#102638] hover:text-[#38834B] transition-colors duration-200"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          mobileAboutOpen ? "rotate-180 text-[#38834B]" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasDropdown && (
                  <div
                    className={`overflow-hidden transition-all duration-200 ease-out ${
                      mobileAboutOpen ? "max-h-48 pb-3" : "max-h-0"
                    }`}
                  >
                    <div className="pl-4 border-l-2 border-[#38834B] space-y-1">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.name}
                          to={child.path}
                          onClick={closeAllMenus}
                          className={({ isActive }) =>
                            `block py-2 px-3 text-[15px] font-semibold transition-colors duration-150 ${
                              isActive
                                ? "bg-[#38834B]/10 text-[#38834B]"
                                : "text-[#102638] hover:bg-[#38834B]/10 hover:text-[#38834B]"
                            }`
                          }
                        >
                          {child.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
