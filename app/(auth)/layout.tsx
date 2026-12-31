
import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#650021] p-6">

      <div className="w-full max-w-md bg-[#FAEEF2] text-[#650021] rounded-2xl p-8 shadow-xl">

        <Link href="/" className="block text-center text-4xl font-bold mb-8">
          Neur<span className="text-[#A17C19]">ON</span>
        </Link>

        {children}

      </div>

    </main>
  );
}
