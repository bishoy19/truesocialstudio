import { useEffect, useState } from "react";
import AppLink from "./AppLink.jsx";

/**
 * Top studio navigation bar with responsive mobile drawer.
 * Shared components may hold local UI state (open/closed) cleanly.
 */
export default function LayoutHeader({ route, compareCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-1.5 focus:left-1.5 focus:z-100 focus:bg-brand focus:p-2.5 focus:text-[#111]"
      >
        Skip to content
      </a>
      <header className="relative mx-auto flex h-[88px] w-[min(1240px,calc(100%-40px))] items-center justify-between gap-[35px] border-b border-studio-border md:h-[108px] md:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
        <AppLink
          to="/"
          className="text-[25px] leading-none font-bold tracking-[-1.6px] whitespace-nowrap md:text-[27px]"
        >
          TrueSocial
          <span className="ml-[5px] align-middle text-[31px] text-brand md:text-[36px]">
            ✳
          </span>
          <small className="mt-2 block text-[8px] font-normal tracking-[2.1px] text-[#aeb4a6]">
            STUDIO / CONCEPT
          </small>
        </AppLink>

        <button
          type="button"
          className="block min-h-[43px] rounded-[30px] border border-[#526642] bg-transparent px-[17px] py-[9px] text-[12px] text-[#e4eed9] md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
        >
          Menu {menuOpen ? "−" : "+"}
        </button>

        <nav
          aria-label="Main"
          className={[
            menuOpen
              ? "absolute top-[87px] -right-5 -left-5 z-10 flex flex-col items-stretch gap-0 border-b border-[#4b613a] bg-studio-drawer p-[25px]"
              : "hidden",
            "text-[13px] md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0 lg:gap-[30px]",
          ].join(" ")}
        >
          <AppLink to="/work" className="p-[15px] md:p-0">
            Work
          </AppLink>
          <AppLink to="/services" className="p-[15px] md:p-0">
            Service studies{compareCount ? " (" + compareCount + ")" : ""}
          </AppLink>
          <AppLink to="/journal" className="p-[15px] md:p-0">
            Notes
          </AppLink>
          <AppLink to="/about" className="p-[15px] md:p-0">
            About
          </AppLink>
          <AppLink
            to="/mix"
            className="mt-2.5 inline-flex min-h-[44px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-5 py-2.5 text-[12px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover md:mt-0"
          >
            Try the mix lab <span className="text-[18px]">↗</span>
          </AppLink>
        </nav>
      </header>
    </>
  );
}
