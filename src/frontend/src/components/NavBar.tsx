import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useProfile } from "@/hooks/useBackend";
import { useActivePet } from "@/hooks/useBackend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Coins, LogOut, Menu, PawPrint, User } from "lucide-react";
import { useState } from "react";
import { PetSprite } from "./PetSprite";

const navLinks = [
  { to: "/dashboard", label: "Dashboard", emoji: "🏠" },
  { to: "/pets", label: "My Pet", emoji: "🐾" },
  { to: "/inventory", label: "Inventory", emoji: "🎒" },
  { to: "/games", label: "Games", emoji: "🎮" },
];

export function NavBar() {
  const { clear } = useInternetIdentity();
  const { data: profile } = useProfile();
  const { data: pet } = useActivePet();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);

  const neopoints = profile ? Number(profile.neopoints) : 0;

  return (
    <nav
      className="sticky top-0 z-50 bg-card border-b-4 border-primary/30 shadow-lg"
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2 flex-shrink-0"
          data-ocid="navbar.logo_link"
        >
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-md">
            <PawPrint className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-black text-xl tracking-tight">
            <span className="text-primary">Neo</span>
            <span className="text-secondary">Paws</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-display font-bold text-sm transition-smooth hover:scale-105 ${
                pathname === link.to
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "hover:bg-muted text-foreground"
              }`}
              data-ocid={`navbar.${link.label.toLowerCase().replace(" ", "_")}_link`}
            >
              <span>{link.emoji}</span>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Neopoints */}
          <div
            className="hidden sm:flex items-center gap-1.5 bg-accent/20 border-2 border-accent/40 rounded-full px-3 py-1.5"
            data-ocid="navbar.neopoints"
          >
            <Coins className="w-4 h-4 text-accent" />
            <span className="font-display font-black text-sm">
              {neopoints.toLocaleString()}
            </span>
          </div>

          {/* Account dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-2 rounded-full border-2 h-10 px-3"
                data-ocid="navbar.account_dropdown"
              >
                {pet ? (
                  <PetSprite
                    species={pet.species}
                    color={pet.color}
                    accessory={pet.accessory}
                    size="sm"
                    className="!w-6 !h-6"
                  />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="hidden sm:inline font-display font-bold text-sm max-w-24 truncate">
                  {profile?.displayName ?? "Trainer"}
                </span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 rounded-2xl border-2"
            >
              <div className="px-3 py-2">
                <p className="font-display font-black text-sm truncate">
                  {profile?.displayName ?? "Trainer"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {neopoints.toLocaleString()} NP
                </p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => clear()}
                className="text-destructive focus:text-destructive font-bold gap-2 rounded-xl"
                data-ocid="navbar.logout_button"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-full"
                data-ocid="navbar.mobile_menu_button"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 rounded-l-3xl border-l-4 border-primary/30"
            >
              <div className="flex flex-col gap-3 mt-8">
                <div className="flex items-center gap-2 mb-4">
                  <PawPrint className="w-5 h-5 text-primary" />
                  <span className="font-display font-black text-lg">
                    <span className="text-primary">Neo</span>
                    <span className="text-secondary">Paws</span>
                  </span>
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-display font-bold text-base transition-smooth ${
                      pathname === link.to
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                    data-ocid={`navbar.mobile_${link.label.toLowerCase().replace(" ", "_")}_link`}
                  >
                    <span className="text-xl">{link.emoji}</span>
                    {link.label}
                  </Link>
                ))}
                <div className="border-t-2 pt-3 mt-2 flex flex-col gap-2">
                  <div className="flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-2xl">
                    <Coins className="w-4 h-4 text-accent" />
                    <span className="font-display font-bold text-sm">
                      {neopoints.toLocaleString()} NP
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-3 rounded-2xl font-display font-bold text-base text-destructive hover:bg-destructive/10 transition-colors w-full"
                    data-ocid="navbar.mobile_logout_button"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
