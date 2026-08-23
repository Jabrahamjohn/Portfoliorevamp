"use client";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import ThemeSwitcher from "./ThemeSwitcher";
import MobileNav from "./MobileNav";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full px-4 py-3 sm:px-6 md:py-4 lg:py-6">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2.5 rounded-full bg-white/70 dark:bg-gray-950/70 backdrop-blur-md border border-black/10 dark:border-white/10 shadow-md lg:bg-transparent lg:dark:bg-transparent lg:border-none lg:shadow-none lg:p-0">
        {/* Brand Logo */}
        <Logo />

        {/* Desktop Navigation Links */}
        <NavLinks />

        {/* Right Section: Desktop Theme Switcher + Mobile/Tablet Drawer Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex">
            <ThemeSwitcher />
          </div>
          <MobileNav />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

