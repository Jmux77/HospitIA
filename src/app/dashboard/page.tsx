import Link from "next/link";
import { getUserAndHotel } from "@/lib/auth";

function Metric({ label, value, detail, icon }: { label: string; value: number | string; detail: string; icon: string }) {
  return <section className="rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-5 shadow-sm">
    <div className="flex items-center justify-between"><p className="text-sm text-[#68756E]">{label}</p><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F0EEE7] text-lg text-[#9B8052]">{icon}</span></div>
    <p className="mt-4 font-serif text-3xl text-[#173B36]">{value}</p><p className="mt-1 text-xs text-[#879189]">{detail}</p>
  </section>;
}

export default async function DashboardPage() {
  const { supabase, hotel, hotelId } = await getUserAndHotel();
  if (!hotel || !hotelId) return null;
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const [
    { count: factsCount },
    { count: publishedCount },
    { count: conversationsCount },
    { count: requestsOpen },
    { data: recentRequests },
    { data: recentConversations }
  ] = await Promise.all([
    supabase.from("hotel_facts").select("id", { count: "exact", head: true }).eq("hotel_id", hotelId),
    supabase.from("hotel_facts").select("id", { count: "exact", head: true }).eq("hotel_id", hotelId).eq("is_public", true),
    supabase.from("conversations").select("id", { count: "exact", head: true }).eq("hotel_id", hotelId).gte("created_at", since),
    supabase.from("guest_requests").select("id", { count: "exact", head: true }).eq("hotel_id", hotelId).eq("status", "open"),
    supabase.from("guest_requests").select("id,guest_name,room_number,category,message,status,created_at").eq("hotel_id", hotelId).order("created_at", { ascending: false }).limit(5),
    supabase.from("conversations").select("id,guest_question,assistant_answer,created_at").eq("hotel_id", hotelId).order("created_at", { ascending: false }).limit(5)
  ]);

  return <div className="space-y-7">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><p className="text-sm font-medium text-[#9B8052]">Copilote IA hôtelier</p><h1 className="mt-1 font-serif text-3xl text-[#173B36]">Bonjour, {hotel.name}</h1><p className="mt-2 text-sm text-[#68756E]">Retrouvez vos assistants, les connaissances de votre établissement et les échanges récents.</p></div>
      <Link href="/dashboard/concierge" className="rounded-full bg-[#173B36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#24564D]">Ouvrir l'assistant IA ↗</Link>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric label="Conversations IA · 7 jours" value={conversationsCount || 0} detail="Échanges enregistrés" icon="✧"/>
      <Metric label="Demandes en attente" value={requestsOpen || 0} detail="Demandes clients à suivre" icon="☷"/>
      <Metric label="Connaissances de l'hôtel" value={factsCount || 0} detail={`${publishedCount || 0} informations publiées`} icon="▤"/>
      <Metric label="Assistants métiers" value="6" detail="Réception, direction, commercial…" icon="✦"/>
    </div>

    <section className="rounded-3xl bg-[#173B36] p-6 text-white shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#D8C39B]">Votre copilote au quotidien</p><h2 className="mt-3 font-serif text-3xl">Une seule interface. Plusieurs expertises.</h2><p className="mt-3 text-sm leading-7 text-[#D0D9D4]">Posez une question à HospitIA ou choisissez le métier concerné. Les réponses peuvent s'appuyer sur les informations que vous avez renseignées pour votre établissement.</p></div>
        <Link href="/dashboard/concierge" className="rounded-full bg-[#D8C39B] px-5 py-3 text-sm font-semibold text-[#18332F]">Accéder aux assistants ↗</Link>
      </div>
      <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Réception","Réponses clients et procédures"],
          ["Direction","Organisation et analyse"],
          ["Commercial","Offres et communications"],
          ["Housekeeping","Protocoles et consignes"],
          ["Relation client","Avis et fidélisation"],
          ["Assistant général","Questions transversales"]
        ].map(([name,description])=><div key={name} className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><p className="font-serif text-lg text-[#E4D2AD]">{name}</p><p className="mt-1 text-xs text-[#C2D0C8]">{description}</p></div>)}
      </div>
    </section>

    <div className="grid gap-5 xl:grid-cols-2">
      <section className="rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-5 shadow-sm">
        <div className="flex items-center justify-between"><div><h2 className="font-serif text-xl text-[#173B36]">Demandes récentes</h2><p className="mt-1 text-xs text-[#879189]">Les sujets qui nécessitent un suivi humain.</p></div><Link href="/dashboard/requests" className="text-xs font-semibold text-[#8D7955]">Tout voir →</Link></div>
        <div className="mt-5 divide-y divide-[#EEEAE1]">
          {recentRequests?.length ? recentRequests.map((item) => <div key={item.id} className="py-3 first:pt-0"><p className="text-sm font-semibold text-[#334B42]">{item.category || "Demande client"}</p><p className="mt-1 text-xs text-[#7D8982]">{item.guest_name || "Client"}{item.room_number ? ` · Chambre ${item.room_number}` : ""} · {item.message}</p></div>) : <p className="py-8 text-center text-sm text-[#879189]">Aucune demande à afficher pour le moment.</p>}
        </div>
      </section>
      <section className="rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-5 shadow-sm">
        <div className="flex items-center justify-between"><div><h2 className="font-serif text-xl text-[#173B36]">Derniers échanges</h2><p className="mt-1 text-xs text-[#879189]">Historique récent de l'assistant client.</p></div><Link href="/dashboard/concierge" className="text-xs font-semibold text-[#8D7955]">Historique →</Link></div>
        <div className="mt-4 space-y-3">
          {recentConversations?.length ? recentConversations.map((item) => <article key={item.id} className="rounded-xl bg-[#F3F1E9] p-4"><p className="text-sm font-semibold text-[#334B42]">{item.guest_question}</p><p className="mt-2 line-clamp-2 text-xs leading-5 text-[#68756E]">{item.assistant_answer}</p><p className="mt-3 text-[10px] text-[#9AA39B]">{new Date(item.created_at).toLocaleString("fr-FR")}</p></article>) : <p className="py-8 text-sm text-[#879189]">Les conversations apparaîtront ici après les premiers échanges.</p>}
        </div>
      </section>
    </div>
    <p className="text-xs text-[#9AA39B]">HospitIA accompagne le travail des équipes et complète les outils de l'établissement ; il ne remplace pas un PMS.</p>
  </div>;
}
