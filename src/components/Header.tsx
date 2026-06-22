"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface HeaderProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
}

interface HeaderSearchProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onSubmit: (query: string) => void;
  className: string;
  placeholder?: string;
}

// 1. Search Input Component using useSearchParams
function SearchInput({
  searchQuery,
  setSearchQuery,
  onSubmit,
  className,
  placeholder = "Хайх...",
}: HeaderSearchProps) {
  const searchParams = useSearchParams();
  const urlSearch = searchParams ? searchParams.get("search") || "" : "";
  const [localQuery, setLocalQuery] = useState(urlSearch);

  useEffect(() => {
    setLocalQuery(urlSearch);
  }, [urlSearch]);

  const value = searchQuery !== undefined ? searchQuery : localQuery;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (setSearchQuery) {
      setSearchQuery(val);
    } else {
      setLocalQuery(val);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(value);
  };

  return (
    <form onSubmit={handleFormSubmit} className={className}>
      <span className="material-symbols-outlined text-slate-400 mr-2 text-[18px] select-none">
        search
      </span>
      <input
        className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs w-full text-white placeholder-slate-500 py-0.5"
        placeholder={placeholder}
        type="text"
        value={value}
        onChange={handleChange}
      />
    </form>
  );
}

// 2. Suspended Search Input Wrapper
function HeaderSearch(props: HeaderSearchProps) {
  return (
    <Suspense
      fallback={
        <div className={props.className}>
          <span className="material-symbols-outlined text-slate-400 mr-2 text-[18px] select-none">
            search
          </span>
          <input
            className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs w-full text-slate-400 placeholder-slate-400 py-0.5"
            placeholder={props.placeholder || "Хайх..."}
            type="text"
            disabled
          />
        </div>
      }
    >
      <SearchInput {...props} />
    </Suspense>
  );
}

// 3. Main Header Component
export default function Header({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
}: HeaderProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string>("");

  // Sync scroll state for sticky style changes
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    // Check initial scroll state
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update active anchor based on current hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      setActiveAnchor(hash);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSearchSubmit = (query: string) => {
    const trimmed = query.trim();
    if (onSearchSubmit) {
      onSearchSubmit({ preventDefault: () => {} } as React.FormEvent);
    } else {
      if (pathname === "/biz") {
        const params = new URLSearchParams(window.location.search);
        if (trimmed) {
          params.set("search", trimmed);
        } else {
          params.delete("search");
        }
        router.push(`/biz?${params.toString()}`);
      } else {
        router.push(`/biz?search=${encodeURIComponent(trimmed)}`);
      }
    }
    setMobileMenuOpen(false);
  };

  // Smooth scroll logic for anchors when on Home page
  const handleMenuClick = (e: React.MouseEvent, href: string, anchorId?: string) => {
    if (anchorId && pathname === "/") {
      e.preventDefault();
      setActiveAnchor(anchorId);
      setMobileMenuOpen(false);
      
      const targetElement = anchorId === "footer" 
        ? document.querySelector("footer") 
        : document.getElementById(anchorId);
        
      if (targetElement) {
        const offset = 88; // main navbar sticky height offset
        const bodyRect = document.body.getBoundingClientRect().top;
        const targetRect = targetElement.getBoundingClientRect().top;
        const targetPosition = targetRect - bodyRect;
        const offsetPosition = targetPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        
        window.history.pushState(null, "", `/#${anchorId}`);
      }
    } else {
      // Allow default router navigation, close mobile menu drawer
      setMobileMenuOpen(false);
      if (!anchorId) {
        setActiveAnchor("");
      }
    }
  };

  // Determine active states for navigation styling
  const isHomeActive = pathname === "/" && !activeAnchor;
  const isBizActive = pathname === "/biz";
  const isTransitActive = pathname === "/transit";
  const isCategoriesActive = activeAnchor === "categories";
  const isListingsActive = activeAnchor === "listings";
  const isContactActive = activeAnchor === "footer";

  return (
    <div className="w-full z-50 flex flex-col">

      {/* 2. Main Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 bg-slate-950/80 backdrop-blur-md border-b border-white/5 ${
          scrolled
            ? "shadow-[0_8px_30px_-6px_rgba(0,0,0,0.3)] py-2.5"
            : "py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between gap-4">
            
            {/* Logo Section */}
            <div className="flex items-center shrink-0">
              <Link
                href="/"
                onClick={(e) => handleMenuClick(e, "/")}
                className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2 group focus-visible:outline-none rounded-lg"
              >
                <div className="bg-gradient-to-br from-[#FF4D00] to-orange-700 rounded-xl p-2 shadow-lg shadow-orange-900/20 group-hover:rotate-3 transition-all">
                  <span className="text-white font-black text-lg leading-none block transform -skew-x-6">S</span>
                </div>
                <span>
                  Shand<span className="text-[#FF4D00]">Hub</span>
                </span>
              </Link>
            </div>

            {/* Center: Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8 justify-center flex-1">
              <Link
                href="/"
                onClick={(e) => handleMenuClick(e, "/")}
                className={`relative text-[13px] font-bold uppercase tracking-widest transition-colors py-2 group/menu ${
                  isHomeActive ? "text-[#FF4D00]" : "text-slate-400 hover:text-white"
                }`}
              >
                Нүүр
                <span
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D00] transition-all duration-200 origin-left ${
                    isHomeActive ? "scale-x-100" : "scale-x-0 group-hover/menu:scale-x-100"
                  }`}
                />
              </Link>
              
              <Link
                href="/biz"
                onClick={(e) => handleMenuClick(e, "/biz")}
                className={`relative text-[13px] font-bold uppercase tracking-widest transition-colors py-2 group/menu ${
                  isBizActive ? "text-[#FF4D00]" : "text-slate-400 hover:text-white"
                }`}
              >
                Бизнесүүд
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D00] transition-all duration-200 origin-left ${
                  isBizActive ? "scale-x-100" : "scale-x-0 group-hover/menu:scale-x-100"
                }`} />
              </Link>

              <Link
                href="/transit"
                onClick={(e) => handleMenuClick(e, "/transit")}
                className={`relative text-[13px] font-bold uppercase tracking-widest transition-colors py-2 group/menu ${
                  isTransitActive ? "text-[#FF4D00]" : "text-slate-400 hover:text-white"
                }`}
              >
                Тээвэр
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D00] transition-all duration-200 origin-left ${
                  isTransitActive ? "scale-x-100" : "scale-x-0 group-hover/menu:scale-x-100"
                }`} />
              </Link>

              <Link
                href="/#categories"
                onClick={(e) => handleMenuClick(e, "/#categories", "categories")}
                className="relative text-[13px] font-bold uppercase tracking-widest transition-colors py-2 group/menu text-slate-400 hover:text-white"
              >
                Ангилал
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D00] transition-all duration-200 origin-left scale-x-0 group-hover/menu:scale-x-100" />
              </Link>

              <Link
                href="/#listings"
                onClick={(e) => handleMenuClick(e, "/#listings", "listings")}
                className="relative text-[13px] font-bold uppercase tracking-widest transition-colors py-2 group/menu text-slate-400 hover:text-white"
              >
                Онцлох
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D00] transition-all duration-200 origin-left scale-x-0 group-hover/menu:scale-x-100" />
              </Link>

              <Link
                href="/#footer"
                onClick={(e) => handleMenuClick(e, "/#footer", "footer")}
                className="relative text-[13px] font-bold uppercase tracking-widest transition-colors py-2 group/menu text-slate-400 hover:text-white"
              >
                Холбоо барих
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D00] transition-all duration-200 origin-left scale-x-0 group-hover/menu:scale-x-100" />
              </Link>
            </div>

            {/* Right: Search, CTA, Login */}
            <div className="hidden md:flex items-center gap-4 lg:gap-5 justify-end">
              {/* Pill Search Input */}
              <HeaderSearch
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-full pl-3.5 pr-2.5 py-1.5 focus-within:border-[#FF4D00] focus-within:bg-slate-950 focus-within:ring-2 focus-within:ring-[#FF4D00]/10 transition-all duration-300 w-full max-w-[210px] lg:max-w-[240px] h-[42px]"
              />

              {/* CTA Button and Login Link */}
              <div className="flex items-center gap-4 shrink-0">
                <Link
                  href="/admin"
                  className="bg-white hover:bg-[#FF4D00] hover:text-white text-slate-950 px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl inline-flex items-center justify-center h-[44px]"
                >
                  Бизнес нэмэх
                </Link>
                <Link
                  href="/admin"
                  className="text-slate-400 font-bold text-xs lg:text-sm hover:text-white transition-colors py-2 px-1 focus-visible:outline-none"
                >
                  Нэвтрэх
                </Link>
              </div>
            </div>

            {/* Mobile Actions and Hamburger Toggle */}
            <div className="flex md:hidden items-center gap-3 shrink-0">
              <Link
                href="/admin"
                className="text-slate-300 font-bold text-xs hover:text-white transition-colors px-3.5 py-2 border border-white/10 hover:border-[#FF4D00]/30 rounded-full bg-white/5"
              >
                Нэвтрэх
              </Link>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 flex items-center justify-center text-white border border-white/10 rounded-full hover:bg-white/5 active:scale-95 transition-all focus:outline-none"
                aria-label="Цэс нээх хаах"
              >
                <span className="material-symbols-outlined text-[22px] select-none">
                  {mobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-t border-white/5 text-white py-5 px-6 flex flex-col gap-4 absolute top-full left-0 w-full z-40 shadow-2xl animate-fade-in">
            {/* Navigation links */}
            <div className="flex flex-col gap-1.5 font-bold uppercase tracking-wider text-xs">
              <Link
                href="/"
                onClick={(e) => handleMenuClick(e, "/")}
                className={`py-2.5 px-3 rounded-lg transition-all ${
                  isHomeActive ? "bg-white/10 text-white" : "hover:bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                Нүүр
              </Link>
              <Link
                href="/biz"
                onClick={(e) => handleMenuClick(e, "/biz")}
                className={`py-2.5 px-3 rounded-lg transition-all ${
                  isBizActive ? "bg-white/10 text-white" : "hover:bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                Бизнесүүд
              </Link>
              <Link
                href="/transit"
                onClick={(e) => handleMenuClick(e, "/transit")}
                className={`py-2.5 px-3 rounded-lg transition-all ${
                  isTransitActive ? "bg-white/10 text-white" : "hover:bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                Тээвэр
              </Link>
              <Link
                href="/#categories"
                onClick={(e) => handleMenuClick(e, "/#categories", "categories")}
                className="py-2.5 px-3 rounded-lg transition-all hover:bg-white/5 text-slate-400 hover:text-white"
              >
                Ангилал
              </Link>
              <Link
                href="/#listings"
                onClick={(e) => handleMenuClick(e, "/#listings", "listings")}
                className="py-2.5 px-3 rounded-lg transition-all hover:bg-white/5 text-slate-400 hover:text-white"
              >
                Онцлох
              </Link>
              <Link
                href="/#footer"
                onClick={(e) => handleMenuClick(e, "/#footer", "footer")}
                className="py-2.5 px-3 rounded-lg transition-all hover:bg-white/5 text-slate-400 hover:text-white"
              >
                Холбоо барих
              </Link>
            </div>

            {/* Mobile Search Input */}
            <HeaderSearch
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSubmit={handleSearchSubmit}
              className="relative w-full mt-1 bg-white/5 border border-white/10 rounded-full pl-3.5 pr-2.5 py-1.5 focus-within:border-[#FF4D00] focus-within:bg-slate-950 flex items-center h-[42px]"
            />

            {/* Mobile CTA */}
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-white hover:bg-[#FF4D00] text-slate-950 hover:text-white font-black text-xs py-3 rounded-full transition-all text-center tracking-widest uppercase shadow-xl mt-2"
            >
              Бизнес нэмэх
            </Link>
          </div>
        )}
      </header>
    </div>
  );
}
