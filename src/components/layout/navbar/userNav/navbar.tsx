"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/buttons/Button"
import { JOIN_URL, NAV_LINKS } from "@/config/routes"
import { SiteLogo } from "@/components/layout/logo/SiteLogo"

interface NavbarProps {
  isHomePage?: boolean
}

const links = [
  { name: "Home", href: NAV_LINKS.HOME },
  { name: "Projects", href: NAV_LINKS.PROJECTS },
  { name: "Team", href: NAV_LINKS.TEAM },
  { name: "Events", href: NAV_LINKS.EVENTS },
  { name: "Sponsors", href: NAV_LINKS.SPONSORS },
  { name: "Mini Games", href: NAV_LINKS.GAME },
  { name: "Contact", href: NAV_LINKS.CONTACT },
]

export function Navbar({ isHomePage = false }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuId = "site-mobile-menu"
  const overHero = isHomePage && !isScrolled

  useEffect(() => {
    const update = () => {
      if (!isHomePage) {
        setIsScrolled(true)
        return
      }
      setIsScrolled(window.scrollY > window.innerHeight * 0.72)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [isHomePage])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav
        className={`relative mx-auto mt-3 w-[min(1200px,calc(100%-1.5rem))] rounded-full border px-4 py-2.5 transition-colors duration-200 sm:px-6 ${
          overHero
            ? "border-white/20 bg-white/10 backdrop-blur-md"
            : "border-black/10 bg-white shadow-sm backdrop-blur-xl"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label="ARCADE PNW home" className="relative flex shrink-0 items-center">
            {/* Both marks are rendered so the swap fades with the bar instead of flashing. */}
            <SiteLogo
              tone="light"
              priority
              className={`h-10 transition-opacity duration-200 sm:h-11 ${overHero ? "opacity-100" : "opacity-0"}`}
            />
            <SiteLogo
              tone="dark"
              priority
              className={`absolute inset-0 h-10 transition-opacity duration-200 sm:h-11 ${overHero ? "opacity-0" : "opacity-100"}`}
            />
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {links.map((link) => (
              <Button
                key={link.name}
                asChild
                variant="ghost"
                size="md"
                className={`rounded-full px-2 text-sm xl:px-4 ${
                  overHero
                    ? "text-white/90 hover:bg-white/15 hover:text-white"
                    : "text-foreground hover:bg-black/5 hover:text-foreground"
                }`}
              >
                <Link href={link.href}>{link.name}</Link>
              </Button>
            ))}
          </div>

          <div className="hidden shrink-0 lg:flex">
            <Button
              asChild
              size="sm"
              className="rounded-full bg-purdue-gold px-5 text-purdue-black hover:bg-purdue-dust"
            >
              <Link href={JOIN_URL} target="_blank" rel="noopener noreferrer">
                Join Us
              </Link>
            </Button>
          </div>

          <Link
            href={NAV_LINKS.GAME}
            onClick={() => setOpen(false)}
            className={`ml-auto whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium lg:hidden ${overHero ? "text-white hover:bg-white/15" : "text-foreground hover:bg-black/5"}`}
          >
            Mini Games
          </Link>

          <Button
            ref={toggleRef}
            className={`shrink-0 lg:hidden ${overHero ? "text-white hover:bg-white/15" : "text-foreground hover:bg-black/5"}`}
            variant="ghost"
            size="icon"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={menuId}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {open ? (
        <div
          id={menuId}
          className="mx-3 mt-2 rounded-3xl border border-black/10 bg-white p-4 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.filter(link => link.href !== NAV_LINKS.GAME).map((link) => (
              <Button
                key={link.name}
                asChild
                variant="ghost"
                className="justify-start text-foreground hover:bg-black/5"
              >
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.name}
                </Link>
              </Button>
            ))}
            <Button asChild className="mt-2 rounded-full">
              <Link
                href={JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
