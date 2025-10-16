import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiSettings, FiBell } from 'react-icons/fi';
import userAvatar from '/public/image.png';

export default function Header() {
  return (
    <header className="relative h-18 shadow-sm sticky top-0 z-50 border-b border-gray-300">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#2A4FBF',
          clipPath: 'polygon(40% 0%, 100% 0%, 100% 100%, 30% 100%)',
        }}
      />
      {/* Content */}
      <div className="relative z-10 flex items-center justify-between h-full px-4">
        {/* Logo on left */}
        <Link href="/" className="flex items-center space-x-3">
          <Image
            src="/companylogo.png"
            alt="Petronet MHB Limited Logo"
            width={150}
            height={30}
            className="object-contain cursor-pointer"
            priority
          />
        </Link>
        {/* Right Section */}
        <div className="flex items-center space-x-5 text-white">
          {/* User Avatar and Name + Role */}
          <div className="flex items-center space-x-2">
            <div className="rounded-full w-8 h-8 overflow-hidden">
              <Image
                src={userAvatar}
                alt="User Avatar"
                width={32}
                height={32}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center space-x-1">
                <span className="font-medium text-sm">Manisha Verma</span>
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" />
                </svg>
              </div>
              <span className="text-blue-100 text-xs">Operator</span>
            </div>
          </div>
          {/* Settings Icon */}
          <FiSettings className="w-5 h-5 text-white cursor-pointer" />
          {/* Notification Icon */}
          <div className="relative">
            <FiBell className="w-5 h-5 text-white cursor-pointer right" />
            <span className="absolute -top-2 -right-2 bg-red-400 text-blue-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
