'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const Menu: React.FC<MenuProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: '自分の記録', href: '/my-record' },
    { label: '体重グラフ', href: '/weight-graph' },
    { label: '目標', href: '/goals' },
    { label: '選択中のコース', href: '/courses' },
    { label: 'コラム一覧', href: '/columns' },
    { label: '設定', href: '/settings' },
  ];

  if (!isOpen) return null;

  return (
      <div className="absolute top-[64px] right-[160px] w-[280px] bg-[#777777] z-50 shadow-lg">
        <nav>
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={onClose}
              className="block px-8 py-6 text-white text-[18px] font-light border-b border-[#FFFFFF1A] hover:bg-[#888888] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
  );
};

export default Menu;

