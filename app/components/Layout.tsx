'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Home' },
    { href: '/record', label: 'Record' },
    { href: '/upload', label: 'Upload' },
    { href: '/transcripts', label: 'Transcripts' },
    { href: '/billing', label: 'Billing' },
    { href: '/settings', label: 'Settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-700 text-white flex flex-col">
        <div className="p-6">
          <div className="w-12 h-12 bg-white text-blue-900 rounded-lg flex items-center justify-center font-bold text-xl">
            DL
          </div>
        </div>
        
        <nav className="flex-1 px-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-4 py-2 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-blue-800 text-white'
                      : 'text-blue-100 hover:bg-blue-800'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4">
          <Link
            href="/login"
            className="block px-4 py-2 bg-blue-800 rounded-lg text-center hover:bg-blue-900 transition-colors"
          >
            Log Out
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-900">DICTALegal</h1>
          <div className="text-gray-600">Welcome — Admin</div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-8">
            {children}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white border-t px-8 py-4 text-center text-sm text-gray-600">
          By using DICTALegal you are agreeing to our Terms and Privacy Policy.
        </div>
      </div>
    </div>
  );
}
