import React from 'react';
import { useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  if (currentPath === '/login' || currentPath === '/register') return null;

  return (
    <nav className="sticky top-0 z-50 bg-white border-rounded-10 border-2 border-black-200">

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <h1 className="text-xl font-bold tracking-tight text-blue-600">
          Social Media App
        </h1>
        <div className="flex items-center space-x-2">
          <a
          href="/home"
          className={`no-underline rounded-xl px-4 py-2 text-sm font-medium transition
          ${currentPath === "/home"
                ? "bg-blue-500 text-white"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }
        `}
          >
            Feed
          </a>
          <a
            href="/chat"
            className={` no-underline rounded-xl px-4 py-2 text-sm font-medium transition
          ${currentPath === "/chat"
                ? "bg-blue-500 text-white"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }
        `}
          >
            Messages
          </a>

          <a
          href="/createPost"
          className={` no-underline rounded-xl px-4 py-2 text-sm font-medium transition
          ${currentPath === "/createPost"
                ? "bg-blue-500 text-white"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }
        `}
          >
            Create
          </a>

          <a
            href="/login"
            onClick={() => localStorage.clear()}
            className="no-underline rounded-xl px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            Logout
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;