"use client";

import { MenuHamburger1Outlined, Telephone1Outlined } from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { type ComponentProps, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./language-switch";
import { navItems } from "./nav-items";

// Sticky bar; border + shadow only once the page has scrolled 8 px.
export function HeaderShell({ className, ...props }: ComponentProps<"header">) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "sticky top-0 z-40 border-b border-transparent bg-background transition-shadow duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:shadow-[0_6px_20px_-12px_rgb(0_0_0/0.18)]",
        className,
      )}
      {...props}
    />
  );
}

export function NavLink({ href, className, ...props }: ComponentProps<typeof Link>) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-sm outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function MobileMenu({ phone }: { phone: string }) {
  const t = useTranslations("Header");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t("openMenu")} className="lg:hidden">
          <Icon icon={MenuHamburger1Outlined} />
        </Button>
      </DialogTrigger>
      <DialogContent side="right" closeLabel={t("closeMenu")} aria-describedby={undefined}>
        <DialogTitle className="sr-only">{t("menuTitle")}</DialogTitle>
        <nav className="mt-14 flex flex-col">
          {navItems.map(({ href, key }) => (
            <DialogClose key={href} asChild>
              <NavLink
                href={href}
                className="border-b border-border py-4 font-heading text-[22px] font-medium text-heading"
              >
                {t(`nav.${key}`)}
              </NavLink>
            </DialogClose>
          ))}
        </nav>
        <div className="mt-auto grid gap-4">
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="flex items-center gap-3 rounded-sm text-heading outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Icon icon={Telephone1Outlined} size={22} className="text-primary" />
            <span>
              <span className="block text-sm text-muted-foreground">{t("callUs")}</span>
              <span className="font-medium tabular-nums">{phone}</span>
            </span>
          </a>
          <LanguageSwitch className="-ml-1.5" />
          <DialogClose asChild>
            <Button asChild size="lg">
              <Link href="/request-an-offer">{t("cta")}</Link>
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
