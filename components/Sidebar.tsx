"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-black text-white p-4">
      <h2 className="text-xl font-bold mb-6">Vocalflow</h2>

      <ul className="space-y-4 text-gray-300">
        <li>
          <Link href="/" className="hover:text-white">
            Dashboard
          </Link>
        </li>

        <li>
          <Link href="/flows" className="hover:text-white">
            Flows
          </Link>
        </li>

        <li>
          <Link href="/settings" className="hover:text-white">
            Settings
          </Link>
        </li>
      </ul>
    </div>
  );
}