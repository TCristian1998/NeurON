
import Sidebar from "@/components/layout/Sidebar";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

export default async function PlatformLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">

      <Sidebar />

      <main className="bg-[#F8F9FA] text-[#30272C] min-w-0 p-6 md:p-8">
        {children}
      </main>

    </div>
  );
}
