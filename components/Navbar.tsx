"use client";
import { useSiteCopy } from "@/lib/jktl/site-copy";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
export default function Navbar() {
  const t = useSiteCopy(),
    path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="legal-nav" aria-label="Main navigation">
      <div className="nav-inner">
        <Link href="/" className="firm-brand" onClick={() => setOpen(false)}>
          <span className="festive-logo">
            <Image
              src={t("components.Navbar.field12")}
              alt=""
              width={44}
              height={44}
            />
            <svg
              className="navbar-christmas-tree"
              viewBox="0 0 32 44"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m16 1 1.7 4 4.3.4-3.3 2.8 1 4.2-3.7-2.2-3.7 2.2 1-4.2L10 5.4l4.3-.4L16 1Z" fill="#C2410C" />
              <path d="M13 35h6v8h-6z" fill="#0B1F4B" />
              <path d="m16 10 9 12h-4l8 10h-5l7 8H1l7-8H3l8-10H7l9-12Z" fill="#166534" />
              <path d="m10 24 12 4M8 33l16 4" stroke="#DBEAFE" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="15" cy="20" r="1.8" fill="#C2410C" />
              <circle cx="21" cy="31" r="1.8" fill="#C2410C" />
              <circle cx="10" cy="35" r="1.8" fill="#C2410C" />
            </svg>
          </span>
          <span>
            {t("components.Navbar.field14")}
            <small>GRATIAS DEO CHAMBERS</small>
          </span>
        </Link>
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <div
          id="site-navigation"
          className={`nav-links ${open ? "is-open" : ""}`}
        >
          {[1, 3, 5, 7, 9].map((i) => (
            <Link
              key={i}
              href={t(`components.Navbar.field${i}`)}
              aria-current={
                path === t(`components.Navbar.field${i}`) ? "page" : undefined
              }
              onClick={() => setOpen(false)}
            >
              {t(`components.Navbar.field${i + 1}`)}
            </Link>
          ))}
          <Link
            className="nav-consult"
            href="/booking"
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
