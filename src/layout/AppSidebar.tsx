"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import SidebarWidget from "./SidebarWidget";
import { UserCircleIcon, BoltIcon, ListIcon } from "../icons/index";
import { CreditCard, MailCheck } from "lucide-react";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path: string;
};

// ------------------ NAV ITEMS ------------------
const navItems: NavItem[] = [
  { icon: <MailCheck className="w-5 h-5" />, name: "Validate Emails", path: "/" },
  { icon: <UserCircleIcon />, name: "Profile", path: "/profile" },
  { icon: <BoltIcon />, name: "Live Check", path: "/live-check" },
  { icon: <ListIcon />, name: "History", path: "/history" },
  { icon: <CreditCard />, name: "Pricing & Plans", path: "/pricing" },
];

// ------------------ SIDEBAR ------------------
const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();
  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
      ${
        isExpanded || isMobileOpen
          ? "w-[290px]"
          : isHovered
          ? "w-[290px]"
          : "w-[90px]"
      }
      ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ----------- Logo ----------- */}
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image
                className="dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <Image
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <Image
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>

      {/* ----------- Nav Section ----------- */}
      <div className="flex flex-col justify-between flex-1 overflow-y-auto no-scrollbar">
        <div>
          <h2
            className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
              !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
            }`}
          >
            Menu
          </h2>

          <ul className="flex flex-col gap-4">
            {navItems.map((nav) => (
              <li key={nav.name}>
                <Link
                  href={nav.path}
                  className={`menu-item group ${
                    isActive(nav.path)
                      ? "menu-item-active"
                      : "menu-item-inactive"
                  }`}
                >
                  <span
                    className={`${
                      isActive(nav.path)
                        ? "menu-item-icon-active text-blue-500"
                        : "menu-item-icon-inactive"
                    }`}
                  >
                    {nav.icon}
                  </span>
                  {(isExpanded || isHovered || isMobileOpen) && (
                    <span
                      className={`menu-item-text ${
                        isActive(nav.path) ? "text-blue-500 font-medium" : ""
                      }`}
                    >
                      {nav.name}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ----------- SaaS Promo Section ----------- */}
        {(isExpanded || isHovered || isMobileOpen) && (
          <div className="mt-6 mb-6 p-4 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 dark:from-blue-800/20 dark:to-indigo-700/20 rounded-2xl border border-blue-200/40 dark:border-blue-900/30 text-center">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
              #1 Tailwind CSS Dashboard
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
              Leading Tailwind Admin Template with 400+ UI Components.
            </p>
            <Link
              href="https://tailadmin.com/"
              target="_blank"
              className="inline-block px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              Upgrade To Pro
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
};

export default AppSidebar;
