"use client";

import Link from "next/link";

import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { getHeaderData } from "../lib/getData";
import type { HeaderVariant, MenuItem } from "../types/event";
import { IoIosArrowDown } from "react-icons/io";



const Header = () => {
    const headerData = getHeaderData() as HeaderVariant;
    const [menuOpen, setMenuOpen] = useState(false);
    const [openMobileSubmenu, setOpenMobileSubmenu] = useState<number | null>(null);
    const router = useRouter();
    const pathname = usePathname();
    const isActive = (item: MenuItem) => {
        if (item.href && item.href !== "/") {
            if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
                return true;
            }
        }
        if (item.children && item.children.length > 0) {
            return item.children.some(child => child.href && (pathname === child.href || pathname.startsWith(`${child.href}/`)));
        }
        if (item.href === "/") return pathname === "/";
        return false;
    };

    const logoObj = typeof headerData.logo === "object" && headerData.logo !== null ? headerData.logo : undefined;

    const handleBookNow = (event?: React.MouseEvent<HTMLButtonElement>) => {
        event?.preventDefault();
        setMenuOpen(false);
        router.push("/src/pages/contact");
    };




    return (
        <header className="fixed left-0 top-0 z-50 w-full bg-[#F3F4F6] shadow-sm font-sans">
            <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8 xl:px-10">
                {/* Logo Area */}
                <div className="flex items-center gap-3 cursor-pointer">
                    {headerData.logoImage ? (
                        <Link href="/" className="flex items-center">
                            <Image
                                src={headerData.logoImage}
                                alt={logoObj?.text1 ? `${logoObj.text1}${logoObj.text2 || ''}` : 'Logo'}
                                width={55}
                                height={80}
                                className="object-contain"
                            />
                            {headerData.logoTag && (
                                <span className="text-[#d61b58] text-sm font-bold uppercase tracking-widest">
                                    {headerData.logoTag}
                                </span>
                            )}
                        </Link>
                    ) : (
                        <div className="flex items-center gap-1">
                            <svg viewBox="0 0 100 100" width="40" height="60" className="text-[#d61b58]">
                                <path d="M50 15 L65 30 L85 30 L70 50 L85 70 L65 70 L50 85 L35 70 L15 70 L30 50 L15 30 L35 30 Z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
                                <path d="M50 28 L62 40 L50 52 L38 40 Z" stroke="currentColor" strokeWidth="3" fill="none" />
                                <path d="M50 48 L62 60 L50 72 L38 60 Z" stroke="currentColor" strokeWidth="3" fill="none" />
                                <circle cx="50" cy="50" r="3" fill="currentColor" />
                            </svg>
                            <div className="text-3xl font-black tracking-tight">
                                <span className="text-[#d61b58]">{logoObj?.text1}</span>
                                <span className="text-slate-800">{logoObj?.text2}</span>
                                <span className="text-[#d61b58]">{logoObj?.text3}</span>
                                <span className="text-slate-800">{logoObj?.text4}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Desktop Nav */}
                <nav className="hidden lg:self-stretch lg:flex lg:items-stretch">
                    <ul className="flex items-stretch gap-8 text-[13px]  font-bold text-slate-600 tracking-wider">
                        {headerData.menu?.map((item: MenuItem, index: number) => (
                            <li key={index} className="relative group flex items-center">
                                <Link
                                    href={item.href || "#"}
                                    onClick={(e) => {
                                        if (!item.href || item.href === "#" || (item.children && item.children.length > 0)) {
                                            e.preventDefault();
                                        }
                                    }}
                                    className={`relative flex items-center gap-1 py-1 transition-colors
        after:absolute
        after:left-0
        after:bottom-0
        after:h-[2px]
        after:w-full
        after:bg-[#d61b58]
        after:origin-left
        after:scale-x-0
        after:transition-transform
        after:duration-300
        hover:after:scale-x-100
        ${isActive(item)
                                            ? "text-[#d61b58] after:scale-x-100"
                                            : "text-slate-600 hover:text-[#d61b58]"
                                        }`}
                                >
                                    {item.label}
                                    {item.children && item.children.length > 0 && (
                                        <IoIosArrowDown className="text-xs transition-transform duration-200 group-hover:rotate-180" />
                                    )}
                                </Link>

                                {/* Dropdown */}
                                {item.children && item.children.length > 0 && (
                                    <ul className="absolute top-full left-0 w-52 bg-white shadow-lg rounded-b-md py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
                                        <div className="absolute -top-2 left-0 w-full h-2" />
                                        {item.children.map((child, childIndex) => (
                                            <li key={childIndex}>
                                                <Link
                                                    href={child.href}
                                                    className={`block px-4 py-2.5 text-[14px] transition-colors ${pathname === child.href
                                                        ? "text-[#d61b58] bg-slate-50"
                                                        : "text-slate-600 hover:text-[#d61b58] hover:bg-slate-50"
                                                        }`}
                                                >
                                                    {child.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Right side: CTA + Hamburger */}
                <div className="flex items-center gap-3">
                    {headerData.button?.label && (
                        <button
                            onClick={handleBookNow}
                            className="bg-[#d61b58] cursor-pointer hover:bg-[#b01648] text-white font-bold py-3 px-7 rounded-[20px] transition-colors text-sm tracking-wide hidden sm:block"
                        >
                            {headerData.button.label}
                        </button>
                    )}

                    {/* Hamburger — mobile only */}
                    <button
                        className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block h-0.5 w-6 bg-slate-700 transition-transform duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
                        <span className={`block h-0.5 w-6 bg-slate-700 transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                        <span className={`block h-0.5 w-6 bg-slate-700 transition-transform duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <nav className="lg:hidden bg-[#F3F4F6] border-t border-slate-200 px-4 pb-4">
                    <ul className="flex flex-col gap-1 pt-4 text-[13px] font-bold text-slate-600 tracking-wider">
                        {headerData.menu?.map((item: MenuItem, index: number) => (
                            <li key={index}>
                                <div className="flex items-center justify-between">
                                    <Link
                                        href={item.href || "#"}
                                        className={`block py-2 transition-colors ${isActive(item)
                                            ? "text-[#d61b58]"
                                            : "text-slate-600 hover:text-[#d61b58]"
                                            }`}
                                        onClick={(e) => {
                                            if (!item.href || item.href === "#" || (item.children && item.children.length > 0)) {
                                                e.preventDefault();
                                                setOpenMobileSubmenu(openMobileSubmenu === index ? null : index);
                                            } else {
                                                setMenuOpen(false);
                                            }
                                        }}
                                    >
                                        {item.label}
                                    </Link>
                                    {item.children && item.children.length > 0 && (
                                        <button
                                            onClick={() => setOpenMobileSubmenu(openMobileSubmenu === index ? null : index)}
                                            className="p-2 hover:text-[#d61b58]"
                                            aria-label="Toggle submenu"
                                        >
                                            <IoIosArrowDown className={`transition-transform duration-200 ${openMobileSubmenu === index ? 'rotate-180' : ''}`} />
                                        </button>
                                    )}
                                </div>

                                {/* Mobile Submenu */}
                                {item.children && item.children.length > 0 && openMobileSubmenu === index && (
                                    <ul className="pl-4 border-l-2 border-[#d61b58] ml-1 mb-2">
                                        {item.children.map((child, childIndex) => (
                                            <li key={childIndex}>
                                                <Link
                                                    href={child.href}
                                                    className={`block py-2 text-[12px] transition-colors ${pathname === child.href
                                                        ? "text-[#d61b58]"
                                                        : "text-slate-500 hover:text-[#d61b58]"
                                                        }`}
                                                    onClick={() => setMenuOpen(false)}
                                                >
                                                    {child.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                        <li>
                            {headerData.button?.label && (
                                <button
                                    onClick={handleBookNow}
                                    className="w-full bg-[#d61b58] cursor-pointer hover:bg-[#b01648] text-white font-bold py-3 px-6 rounded-[20px] transition-colors text-sm tracking-wide sm:hidden mt-2"
                                >
                                    {headerData.button.label}
                                </button>
                            )}
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default Header;


