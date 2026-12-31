"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/(auth)/actions";

export default function Sidebar() {
  const pagina = usePathname();

  const meniu = [
    { nume: "Acasă", link: "/dashboard", icon: "🏠" },
    { nume: "Biblioteca mea", link: "/biblioteca", icon: "📚" },
  ];

  return (
    <aside className="flex flex-col bg-[#650021] p-6 text-white md:min-h-screen">

      {/* Logo */}
      <Link href="/dashboard">
        <h1 className="text-3xl font-bold">
          Neur<span className="text-[#D4AF37]">ON</span>
        </h1>
      </Link>

      <p className="mt-2 text-sm text-[#EBCFD9]">
        NeurON. Stres OFF.
      </p>

      {/* Meniu */}
      <nav className="mt-10 flex flex-col gap-2">

        {meniu.map((element) => (
          <Link
            key={element.link}
            href={element.link}
            className={`rounded-lg px-4 py-3 transition-colors ${
              pagina === element.link
                ? "bg-white/15 border-l-4 border-[#D4AF37]"
                : "hover:bg-white/10"
            }`}
          >
            {element.icon} {element.nume}
          </Link>
        ))}

      </nav>

      {/* Deconectare */}
      <form action={logout} className="mt-auto pt-8">

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg px-4 py-3 text-left hover:bg-white/10"
        >
          🚪 Deconectare
        </button>

      </form>

    </aside>
  );
}