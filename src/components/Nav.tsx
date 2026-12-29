"use client";
import * as Menu from "@radix-ui/react-dropdown-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { ThemeProvider, useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { MotionConfig } from "motion/react";
import {
  Sun,
  Moon,
  Monitor,
  ChevronDown,
  Menu as Bars,
  X,
  ArrowUpRight,
  Globe2,
} from "lucide-react";
import { Locale, navigation, translator } from "@/lib/site";
import { products } from "@/lib/products";
import { Brand, Icon } from "./Brand";
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
export function Switches({ l }: { l: Locale }) {
  const path = usePathname(),
    { setTheme } = useTheme(),
    t = translator(l),
    next = l === "en" ? "id" : "en";
  return (
    <div className="switches flex items-center">
      {/* The locale owns the root layout. Load its theme bootstrap with the document. */}
      <a
        href={"/" + next + path.slice(3)}
        onClick={(e) => {
          e.currentTarget.search = window.location.search;
          e.currentTarget.hash = window.location.hash;
        }}
        aria-label={next === "id" ? "EN → Bahasa Indonesia" : "ID → English"}
      >
        <Globe2 size={16} />
        {l.toUpperCase()}
        <ChevronDown size={12} />
      </a>
      <Menu.Root>
        <Menu.Trigger aria-label={t("Theme", "Tema")}>
          <Sun className="sun" />
          <Moon className="moon" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content align="end" sideOffset={6} className="popover">
            {[
              t("Light", "Terang"),
              t("Dark", "Gelap"),
              t("System", "Sistem"),
            ].map((v, i) => {
              const I = [Sun, Moon, Monitor][i];
              return (
                <Menu.Item
                  className="item"
                  key={i}
                  onSelect={() => setTheme(["light", "dark", "system"][i])}
                >
                  <I size={16} />
                  {v}
                </Menu.Item>
              );
            })}
          </Menu.Content>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
export function Header({ l }: { l: Locale }) {
  const path = usePathname(),
    nav = navigation(l),
    t = translator(l),
    [open, set] = useState(false);
  const links = Object.entries(nav)
    .slice(2, 5)
    .map(([k, v]) => (
      <Link
        key={k}
        aria-current={path === "/" + l + "/" + k ? "page" : undefined}
        href={"/" + l + "/" + k}
      >
        {v}
      </Link>
    ));
  const items = products(l).map((p) => (
    <Link className="item" key={p.id} href={"/" + l + "/products/" + p.slug}>
      <Icon p={p} />
      <span>
        {p.name}
        <small>{p.short}</small>
      </span>
    </Link>
  ));
  const cta = (
    <Link className="btn black" href={"/" + l + "/products"}>
      {t("Explore Products", "Jelajahi Produk")}
      <ArrowUpRight size={16} />
    </Link>
  );
  return (
    <header>
      <div className="wrap bar">
        <Link href={"/" + l}>
          <Brand />
        </Link>
        <nav>
          <Menu.Root>
            <Menu.Trigger data-active={path.includes("/products")}>
              {nav.products}
              <ChevronDown size={14} />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Content align="start" sideOffset={14} className="popover">
                {items.map((a) => (
                  <Menu.Item key={a.key} asChild>
                    {a}
                  </Menu.Item>
                ))}
              </Menu.Content>
            </Menu.Portal>
          </Menu.Root>
          {links}
        </nav>
        <div className="flex items-center gap-4">
          <Switches l={l} />
          {cta}
          <Dialog.Root open={open} onOpenChange={set}>
            <Dialog.Trigger className="hamb" aria-label="Menu">
              <Bars />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="scrim" />
              <Dialog.Content
                aria-describedby={undefined}
                className="drawer"
                onClick={(e) => {
                  if ((e.target as Element).closest("a")) set(false);
                }}
              >
                <div className="flex justify-between">
                  <Dialog.Title>
                    <Brand />
                  </Dialog.Title>
                  <Dialog.Close aria-label={t("Close", "Tutup")}>
                    <X />
                  </Dialog.Close>
                </div>
                <b>{nav.products}</b>
                {items}
                {links}
                {cta}
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
