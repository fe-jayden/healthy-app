'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Menu from './Menu';

const Header: React.FC = () => {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuItemBaseClass = "flex items-center gap-2 cursor-pointer hover:text-[#FF963C] transition-colors";
    const menuItems =[
        {
          label: "自分の記録",
          iconPath: "/icons/icon_memo.svg",
          className: menuItemBaseClass,
          alt: "Memo icon",
          href: "/my-record"
        },
        {
          label: "チャレンジ",
          iconPath: "/icons/icon_challenge.svg",
          className: menuItemBaseClass,
          alt: "Challenge icon",
          href: "/challenge"
        },
        {
          label: "お知らせ",
          iconPath: "/icons/icon_info.svg",
          className: `${menuItemBaseClass} relative`,
          alt: "Info icon",
          href: "/info"
        }
      ];
  return (
    <header className="bg-[#414141] w-full relative">
      <div className="mx-auto relative h-[64px] max-w-[1280px]" >
        <Link href="/" className="absolute flex-center w-[144px] h-[64px] left-[160px] top-0 cursor-pointer hover:opacity-80 transition-opacity">
          <Image 
            src="/icons/logo.svg" 
            alt="Healthy App Logo"
            width={144}
            height={64}
            className="object-contain"
          />
        </Link>

        <nav 
          className="absolute flex items-center gap-8 h-full left-1/2 -translate-x-1/2 text-[16px] leading-[23px] font-light"
        >
          {menuItems.map((item, idx) => {
            const isActive = pathname === item.href;
            const textColor = isActive ? 'text-[#FF963C]' : 'text-white';
            
            return (
                <Link className={`${item.className} ${textColor}`} key={item.label + idx} href={item.href}>
                <Image 
                  src={item.iconPath}
                  alt={item.alt}
                  width={24}
                  height={24}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <button 
          className="absolute flex-center flex-col gap-1.5 cursor-pointer hover:opacity-80 transition-opacity w-[32px] h-[32px] top-[16px] left-[1088px]"
          aria-label="Menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <Image
            src={isMenuOpen ? "/icons/icon_close.svg" : "/icons/icon_menu.svg"}
            alt={"Menu"}
            width={24}
            height={24}
          />
        </button>
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </div>
    </header>
  );
};
export default Header;