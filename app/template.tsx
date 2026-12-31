"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function Template({
  children,
}: {
  children: ReactNode;
}) {
  const pagina = usePathname();

  return (
    <div key={pagina} className="animatie-pagina">
      {children}
    </div>
  );
}