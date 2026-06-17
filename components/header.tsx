"use client";

import { useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "./theme-provider";
import { TickerTape } from "./ticker-tape";

const NAV_ITEMS = [
  { href: "#about", label: "Sobre mí", code: "ABT" },
  { href: "#work", label: "Proyectos", code: "WRK" },
  { href: "#stack", label: "Stack", code: "STK" },
  { href: "#contact", label: "Contacto", code: "CNT" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md">
      <TickerTape />
      <div className="border-b border-line">
        <nav className="mx-auto max-w-6xl px-6 lg:px-8 flex items-center justify-between h-16">
          <a
            href="#top"
            className="font-display text-lg font-medium tracking-tight text-ink"
          >
            F. Lechuga
            <span className="text-accent">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors"
              >
                <span className="font-mono text-[10px] text-accent opacity-70 group-hover:opacity-100">
                  {item.code}
                </span>
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Activar modo claro" : "Activar modo oscuro"}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink hover:border-accent hover:text-accent transition-colors"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-full bg-ink text-bg px-4 py-2 text-sm font-medium hover:bg-accent transition-colors"
            >
              Hablemos
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menú"
              className="md:hidden grid h-9 w-9 place-items-center rounded-full border border-line text-ink"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div className="md:hidden border-b border-line bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-sm text-ink-soft"
              >
                <span className="font-mono text-[10px] text-accent">{item.code}</span>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
