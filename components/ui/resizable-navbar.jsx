"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
} from "motion/react";
import Link from "next/link";

import React, { useEffect, useRef, useState } from "react";

export const Navbar = ({ children, className }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      frame = 0;
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;
      const nextVisible = currentScrollY > 100;

      setVisible((previous) => previous === nextVisible ? previous : nextVisible);
      if (currentScrollY <= 50) {
        setIsNavbarVisible((previous) => previous ? previous : true);
      } else if (Math.abs(scrollDifference) > 3) {
        const nextNavbarVisible = !(scrollDifference > 0 && currentScrollY > 100);
        setIsNavbarVisible((previous) => previous === nextNavbarVisible ? previous : nextNavbarVisible);
      }
      lastScrollY.current = currentScrollY;
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      // IMPORTANT: Change this to class of `fixed` if you want the navbar to be fixed
      className={cn("fixed inset-x-0 z-40 w-full", className)}
      animate={{
        y: isNavbarVisible ? 0 : -100,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        duration: 0.3,
      }}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible, isNavbarVisible })
          : child
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible, isNavbarVisible }) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(10px)" : "none",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "70%" : "100%",
        y: visible ? 20 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      style={{
        minWidth: "800px",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-[1800px] flex-row items-center justify-between self-start rounded-full bg-transparent px-4 py-4 lg:flex",
        visible && "bg-white/80",
        className
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible, isNavbarVisible })
          : child
      )}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick, visible, activeItem }) => {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "hidden flex-1 flex-row items-center justify-center space-x-2 font-medium transition duration-200 lg:flex lg:space-x-2",
        className
      )}
    >
      {items.map((item, idx) => (
        <button
          onMouseEnter={() => setHovered(idx)}
          onClick={item.onClick || onItemClick}
          className={cn(
            "relative px-4 py-2 text-white font-josefin-sans uppercase hover:text-white/90 hover:tracking-wide transition duration-200 cursor-pointer",
            visible && "text-black/90 hover:text-black/80",
            activeItem === item.id && (visible ? "text-black navbar_item_active" : "text-white navbar_item_active")
          )}
          key={`link-${idx}`}
        >
          {(hovered === idx || activeItem === item.id) && (
            <motion.div
              layoutId="hovered"
              className={cn(
                "absolute inset-0 h-full w-full rounded-full bg-black/60",
                visible && "bg-gray-100",
                activeItem === item.id && (visible ? "navbar_item_active_bg_light" : "navbar_item_active_bg")
              )}
            />
          )}
          <span className="relative z-20">{item.name}</span>
        </button>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible, isNavbarVisible }) => {
  return (
    <motion.div
      animate={{
        y: 0,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-[2rem] bg-[#11151c]/90 px-3 py-2 shadow-none backdrop-blur-none lg:hidden",
        className
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible, isNavbarVisible })
          : child
      )}
    </motion.div>
  );
};

export const MobileNavHeader = ({ children, className, visible }) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible })
          : child
      )}
    </div>
  );
};

export const MobileNavMenu = ({ children, className, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-x-0 top-[120px] z-50 flex w-full flex-col items-start justify-start gap-4 rounded-lg bg-white px-4 py-8 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({ isOpen, onClick, visible }) => {
  const Icon = isOpen ? IconX : IconMenu2;

  return (
    <button
      type="button"
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      onClick={onClick}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59a52]"
    >
      <Icon aria-hidden="true" className={cn("text-white", visible && "text-black")} />
    </button>
  );
};

export const NavbarLogo = ({ visible }) => {
  return (
    <Link
      href="/"
      className={cn(
        "navbar_brand relative z-20 mr-4 flex items-center px-2 text-sm font-normal",
        visible && "navbar_brand_visible"
      )}
      aria-label="Rohan Shelar home"
    >
      <span className="navbar_brand_mark">RS</span>
      <span className="navbar_brand_copy">
        <span className="navbar_brand_text">Rohan Shelar</span>
      </span>
    </Link>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  visible = false,
  isNavbarVisible,
  ...props
}) => {
  const baseStyles =
    "px-4 py-2 rounded-md bg-white button text-black text-sm font-semibold relative cursor-pointer hover:-translate-y-0.5 transition duration-300 inline-block text-center font-josefin-sans uppercase";

  const variantStyles = {
    ghost: "bg-transparent",
    primary:
      "shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] bg-primary rounded-full text-white",
    outline: visible 
      ? "border border-black rounded-full bg-black text-white hover:bg-transparent hover:text-black" 
      : "border border-black rounded-full bg-white text-black hover:text-white hover:bg-transparent hover:border-white",
    secondary: "bg-transparent border border-transparent shadow-none hover:text-primary hover:border rounded-full hover:border-primary",
    dark: "bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    gradient:
      "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
