"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", label: "Home" },
    { href: "/record", label: "Record" },
    { href: "/upload", label: "Upload" },
    { href: "/transcripts", label: "Transcripts" },
    { href: "/billing", label: "Billing" },
    { href: "/settings", label: "Settings" },
  ];

  return (
    <div className="flex h-screen" style={{ backgroundColor: "#FAFAFA" }}>
      {/* Sidebar - Navy (#0B132B) */}
      <div
        className="w-64 flex flex-col"
        style={{ backgroundColor: "#0B132B" }}
      >
        <div className="p-6">
          <div
            className="w-12 h-12 bg-white rounded-lg flex items-center justify-center font-bold text-xl font-[var(--font-manrope)]"
            style={{ color: "#0B132B" }}
          >
            DL
          </div>
        </div>

        <nav className="flex-1 px-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-4 py-2 rounded-lg transition-colors font-[var(--font-source-sans)] ${
                    pathname === item.href
                      ? "bg-white/10 text-white"
                      : "text-white/80 hover:bg-white/5"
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
            className="block px-4 py-2 rounded-lg text-center transition-colors font-[var(--font-source-sans)] text-white/80 hover:bg-white/5"
          >
            Log Out
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h1
            className="text-2xl font-bold font-[var(--font-manrope)]"
            style={{ color: "#0B132B" }}
          >
            DICTALegal
          </h1>
          <div
            className="font-[var(--font-source-sans)]"
            style={{ color: "#3D251E" }}
          >
            Welcome – Admin
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-8">{children}</div>
        </div>

        {/* Footer */}
        <div
          className="bg-white border-t px-8 py-4 text-center text-sm font-[var(--font-source-sans)]"
          style={{ color: "#3D251E" }}
        >
          By using DICTALegal you are agreeing to our Terms and Privacy Policy.
        </div>
      </div>
    </div>
  );
}
