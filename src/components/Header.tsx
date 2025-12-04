"use client";

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

const Header = () => {
  const { data: session, status } = useSession();

  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white hover:text-gray-300">
          Family Hub
        </Link>
        <nav>
          <ul className="flex space-x-6 items-center">
            {status === 'authenticated' && (
              <>
                <li>
                  <Link href="/profile" className="hover:text-gray-300">
                    Profile
                  </Link>
                </li>
                <li>
                  <span className="text-gray-300">Welcome, {session.user?.name}!</span>
                </li>
                <li>
                  <button
                    onClick={() => signOut({ callbackUrl: '/login' })}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                  >
                    Sign Out
                  </button>
                </li>
              </>
            )}
            {status === 'unauthenticated' && (
               <li>
                  <Link href="/login" className="hover:text-gray-300">
                    Sign In
                  </Link>
                </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
