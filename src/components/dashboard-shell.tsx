"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Brand } from "@/components/brand";
import type { HotelSummary } from "@/lib/auth";

const navigation = [
  { href: "/dashboard", label: "Vue d'ensemble", icon: "⌂" },
  { href: "/dashboard/concierge", label: "Concierge IA", icon: "✧" },
  { href: "/dashboard/facts", label: "Base de connaissances", icon: "▤" },
  { href: "/dashboard/rooms", label: "Hébergement", icon: "▦" },
  { href: "/dashboard/requests", label: "Demandes clients", icon: "☷" },
  { href: "/dashboard/stats", label: "Statistiques", icon: "▥" },
  { href: "/dashboard/settings", label: "Paramètres", icon: "⚙" }
];

export function DashboardShell({ children, hotels, activeHotel, role, email }: {
  children: React.ReactNode; hotels: HotelSummary[]; activeHotel: HotelSummary; role: string; email: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [switching, setSwitching] = useState(false);
  const [notice, setNotice] = useState("");

  async function switchHotel(hotelId: string) {
    setSwitching(true); setNotice("");
    try {
      const response = await fetch("/api/hotels/switch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hotelId }) });
      if (!response.ok) throw new Error("switch_failed");
      router.refresh();
    } catch { setNotice("Impossible de changer d'établissement. Réessayez."); }
    finally { setSwitching(false); }
  }

  async function signOut() {
    await createClient().auth.signOut(); router.replace("/login"); router.refresh();
  }

  const roleLabel = role === "owner" ? "Propriétaire" : role === "manager" ? "Direction" : "Équipe";

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-[#173B36]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[276px] flex-col border-r border-[#E7E3D9] bg-[#FBFAF7] px-6 py-7 md:flex">
        <Brand />
        <div className="mt-10 rounded-2xl border border-[#E8E3D8] bg-[#F3F1E9] p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#8B9188]">Établissement actif</p>
          <p className="mt-2 truncate font-serif text-lg text-[#173B36]">{activeHotel.name}</p>
          <p className="mt-1 truncate text-xs text-[#7C8880]">{activeHotel.city || "Votre établissement"} · {activeHotel.country}</p>
          {hotels.length > 1 && <select aria-label="Changer d'établissement" className="mt-4 w-full rounded-xl border border-[#E3DED2] bg-white px-3 py-2.5 text-xs" value={activeHotel.id} onChange={(event) => switchHotel(event.target.value)} disabled={switching}>{hotels.map((hotel) => <option key={hotel.id} value={hotel.id}>{hotel.name}</option>)}</select>}
        </div>
        <nav className="mt-9 flex-1 space-y-1">
          <p className="mb-4 px-3 text-[9px] font-semibold uppercase tracking-[.2em] text-[#A0A59D]">Espace de travail</p>
          {navigation.map((item) => {
            const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
            return <Link key={item.href} href={item.href} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all ${active ? "bg-[#173B36] text-white shadow-lg shadow-[#173B36]/10" : "text-[#64716A] hover:bg-[#F0EEE7] hover:text-[#173B36]"}`}>
              <span className={`grid h-7 w-7 place-items-center rounded-lg text-base ${active ? "text-[#D8C39B]" : "text-[#9B8052] group-hover:bg-white"}`}>{item.icon}</span>{item.label}
            </Link>;
          })}
          <Link href={`/guest/${activeHotel.id}`} target="_blank" className="mt-6 flex items-center gap-3 rounded-xl border border-[#D8C9A9]/60 bg-[#F7F1E5] px-3 py-3 text-[13px] font-semibold text-[#806B45] transition hover:bg-[#F0E7D5]"><span className="grid h-7 w-7 place-items-center text-base">↗</span>Ouvrir la vue client</Link>
        </nav>
        <div className="border-t border-[#E9E5DC] pt-5">
          <p className="truncate text-xs font-semibold text-[#334B42]">{email || "Compte connecté"}</p>
          <p className="mt-1 text-[10px] text-[#879189]">{roleLabel} · Offre {activeHotel.plan}</p>
          <button onClick={signOut} className="mt-4 text-xs font-medium text-[#879189] transition hover:text-red-700">Se déconnecter</button>
        </div>
      </aside>

      <div className="md:pl-[276px]">
        <header className="sticky top-0 z-20 border-b border-[#E7E3D9] bg-[#FBFAF7]/95 px-4 py-4 backdrop-blur-xl md:px-9">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <div className="md:hidden"><Brand /></div>
            <div className="hidden md:block"><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9A8B6E]">Espace professionnel</p><p className="mt-1 font-serif text-lg">{activeHotel.name}</p></div>
            <div className="flex items-center gap-3">
              {hotels.length > 1 && <select aria-label="Établissement" className="max-w-[170px] rounded-xl border border-[#E3DED2] bg-white px-3 py-2 text-xs md:hidden" value={activeHotel.id} onChange={(event) => switchHotel(event.target.value)} disabled={switching}>{hotels.map((hotel) => <option key={hotel.id} value={hotel.id}>{hotel.name}</option>)}</select>}
              <span className="hidden items-center gap-2 rounded-full border border-[#DCE8DC] bg-[#EFF5ED] px-3 py-2 text-[10px] font-semibold text-[#55785C] sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-[#789C76]"/> Établissement actif</span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#D8C39B] bg-[#173B36] font-serif text-sm text-[#E4D2AD]">H</span>
            </div>
          </div>
          <nav className="mt-4 flex gap-1 overflow-x-auto pb-1 md:hidden">
            {navigation.map((item) => { const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href); return <Link key={item.href} href={item.href} className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${active ? "bg-[#173B36] text-white" : "bg-[#EFEEE8] text-[#65726A]"}`}>{item.label}</Link>; })}
            <Link href={`/guest/${activeHotel.id}`} target="_blank" className="shrink-0 rounded-full bg-[#F2EBDd] px-3 py-2 text-xs font-semibold text-[#806B45]">Vue client ↗</Link>
          </nav>
        </header>
        {notice && <p role="alert" className="mx-auto mt-4 max-w-7xl px-6 text-sm text-red-600">{notice}</p>}
        <main className="mx-auto max-w-7xl px-4 py-7 md:px-9 md:py-10">{children}</main>
      </div>
    </div>
  );
}
