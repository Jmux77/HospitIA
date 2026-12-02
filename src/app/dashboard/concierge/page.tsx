import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserAndHotel } from "@/lib/auth";
import { StaffAssistant } from "@/components/staff-assistant";

export default async function ConciergePage() {
  const { supabase, hotel, hotelId } = await getUserAndHotel();
  if (!hotel || !hotelId) redirect("/dashboard");
  const [{ count: factsCount }] = await Promise.all([
    supabase.from("hotel_facts").select("id", { count: "exact", head: true }).eq("hotel_id", hotelId)
  ]);

  return <div className="space-y-5">
    <StaffAssistant hotelName={hotel.name} factsCount={factsCount || 0}/>
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-4">
      <div><p className="text-xs font-semibold text-[#334B42]">Votre concierge client</p><p className="mt-1 text-[10px] text-[#879189]">Un espace distinct destiné aux voyageurs de votre établissement.</p></div>
      <Link href={`/guest/${hotelId}`} target="_blank" className="rounded-full border border-[#D8C9A9] px-4 py-2.5 text-xs font-semibold text-[#806B45] hover:bg-[#F7F1E5]">Ouvrir le concierge client ↗</Link>
    </div>
  </div>;
}
