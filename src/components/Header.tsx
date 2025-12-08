"use client";

import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white hover:text-gray-300">
          Family Hub
        </Link>
        <nav>
          <ul className="flex space-x-6 items-center">
            {/* Navigation links can be added here if needed,
                but without authentication, user-specific links are removed. */}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
