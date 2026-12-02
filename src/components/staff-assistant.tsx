"use client";

import { useState } from "react";

const assistants = [
  { id: "general", name: "Assistant général", role: "Questions transversales", icon: "✦", description: "Votre copilote pour les sujets du quotidien hôtelier.", prompts: ["Prépare un brief d'équipe pour aujourd'hui.", "Propose un plan d'amélioration de l'expérience client.", "Aide-moi à rédiger une procédure interne."] },
  { id: "frontdesk", name: "Réception", role: "Accueil & opérations", icon: "⌂", description: "Accueil, e-mails, réclamations et procédures de réception.", prompts: ["Rédige une réponse à un client mécontent du bruit.", "Prépare un e-mail de confirmation de réservation.", "Comment gérer une arrivée tardive ?"] },
  { id: "management", name: "Direction", role: "Pilotage & management", icon: "▥", description: "Organisation, réunions, qualité et aide à la décision.", prompts: ["Prépare l'ordre du jour d'une réunion hebdomadaire.", "Propose des indicateurs de satisfaction pertinents.", "Structure un plan d'action après des avis négatifs."] },
  { id: "sales", name: "Commercial", role: "Ventes & communication", icon: "↗", description: "Offres, devis, séminaires et prospection.", prompts: ["Rédige une proposition pour un séjour romantique.", "Prépare un e-mail de prospection à une entreprise.", "Présente une offre séminaire sans inventer de tarifs."] },
  { id: "housekeeping", name: "Housekeeping", role: "Étages & qualité", icon: "▤", description: "Protocoles, checklists, consignes et coordination.", prompts: ["Crée une checklist de nettoyage d'une chambre.", "Rédige une procédure pour les objets trouvés.", "Prépare une fiche de prise de poste pour une gouvernante."] },
  { id: "guest", name: "Relation client", role: "Satisfaction & fidélisation", icon: "♡", description: "Avis, satisfaction, fidélisation et messages clients.", prompts: ["Réponds avec tact à un avis négatif.", "Rédige un message de remerciement après séjour.", "Propose trois actions de fidélisation simples."] }
] as const;

type AssistantId = typeof assistants[number]["id"];
type Message = { role: "user" | "assistant"; content: string };

export function StaffAssistant({ hotelName, factsCount }: { hotelName: string; factsCount: number }) {
  const [active, setActive] = useState<AssistantId>("general");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const assistant = assistants.find(item => item.id === active) || assistants[0];

  function selectAssistant(id: AssistantId) {
    if (loading) return;
    setActive(id);
    setMessages([]);
    setInput("");
    setError("");
  }

  async function send(value = input) {
    const question = value.trim();
    if (!question || loading) return;
    const nextMessages: Message[] = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assistant: active, messages: nextMessages.slice(-10) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Une erreur est survenue.");
      setMessages(current => [...current, { role: "assistant", content: data.answer }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Impossible de contacter l'assistant.");
    } finally {
      setLoading(false);
    }
  }

  return <div className="space-y-5">
    <div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#9B8052]">Copilote IA hôtelier</p><h1 className="mt-2 font-serif text-3xl text-[#173B36]">Les assistants de {hotelName}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-[#68756E]">Choisissez une expertise ou posez votre question à l'assistant général. Les réponses s'appuient sur les connaissances renseignées pour votre établissement.</p></div>

    <div className="grid gap-4 xl:grid-cols-[270px_minmax(0,1fr)]">
      <aside className="rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-3">
        <p className="px-3 py-3 text-[9px] font-semibold uppercase tracking-[.2em] text-[#A0A59D]">Choisir un assistant</p>
        <div className="grid grid-cols-2 gap-2 xl:grid-cols-1">
          {assistants.map(item=><button key={item.id} type="button" onClick={()=>selectAssistant(item.id)} aria-pressed={active===item.id} className={`flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition ${active===item.id?"bg-[#173B36] text-white shadow-lg shadow-[#173B36]/10":"text-[#64716A] hover:bg-[#F0EEE7]"}`}>
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-lg ${active===item.id?"bg-white/10 text-[#D8C39B]":"bg-[#F0EEE7] text-[#9B8052]"}`}>{item.icon}</span>
            <span className="min-w-0"><span className="block truncate text-xs font-semibold">{item.name}</span><span className={`mt-1 block truncate text-[9px] ${active===item.id?"text-white/60":"text-[#9AA39B]"}`}>{item.role}</span></span>
          </button>)}
        </div>
        <div className="mt-4 rounded-xl bg-[#F3F1E9] p-4"><p className="text-[9px] font-semibold uppercase tracking-[.16em] text-[#9B8052]">Contexte hôtel</p><p className="mt-2 font-serif text-2xl text-[#173B36]">{factsCount}</p><p className="mt-1 text-[10px] leading-4 text-[#7D8982]">information(s) dans la base de connaissances</p><p className="mt-3 text-[10px] leading-5 text-[#7D8982]">Complétez vos informations pour obtenir des réponses mieux adaptées à votre établissement.</p></div>
      </aside>

      <section className="flex min-h-[650px] min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] shadow-sm">
        <header className="flex items-center gap-3 border-b border-[#EEEAE1] px-5 py-5 sm:px-7"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#173B36] font-serif text-xl text-[#D8C39B]">{assistant.icon}</span><div className="min-w-0"><h2 className="font-serif text-xl text-[#173B36]">{assistant.name}</h2><p className="mt-1 text-xs text-[#879189]">{assistant.description}</p></div><button type="button" onClick={()=>setMessages([])} disabled={!messages.length||loading} className="ml-auto shrink-0 rounded-full border border-[#E3DED2] px-3 py-2 text-[10px] font-semibold text-[#68756E] hover:bg-white disabled:opacity-40">Nouvelle discussion</button></header>
        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-7" aria-live="polite">
          {messages.length===0 && <div className="max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#9B8052]">Bonjour, que souhaitez-vous faire ?</p><p className="mt-3 font-serif text-2xl leading-snug text-[#173B36]">Comment puis-je aider votre équipe aujourd'hui ?</p><p className="mt-2 text-sm leading-6 text-[#7D8982]">Je suis {assistant.name.toLowerCase()}. {assistant.description}</p><div className="mt-7 grid gap-2 sm:grid-cols-2">{assistant.prompts.map(prompt=><button key={prompt} type="button" onClick={()=>send(prompt)} className="rounded-xl border border-[#E5E1D7] bg-white p-4 text-left text-xs leading-5 text-[#65736A] transition hover:border-[#B99A65] hover:text-[#173B36]">{prompt}<span className="ml-2 text-[#9B8052]">↗</span></button>)}</div></div>}
          {messages.map((message,index)=><div key={index} className={`max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-4 text-sm leading-7 sm:max-w-[85%] ${message.role==="user"?"ml-auto rounded-br-sm bg-[#173B36] text-white":"rounded-bl-sm border border-[#EAE7DF] bg-white text-[#43544D] shadow-sm"}`}><p className={`mb-1 text-[9px] font-semibold uppercase tracking-[.16em] ${message.role==="user"?"text-white/55":"text-[#9B8052]"}`}>{message.role==="user"?"Vous":assistant.name}</p>{message.content}</div>)}
          {loading && <div className="flex items-center gap-2 text-xs text-[#879189]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#9B8052]"/> {assistant.name} prépare une réponse…</div>}
          {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">{error}</div>}
        </div>
        <form onSubmit={event=>{event.preventDefault();void send();}} className="border-t border-[#EEEAE1] p-4 sm:p-5"><div className="flex gap-2 rounded-full border border-[#E3DED2] bg-white p-2 pl-5"><input value={input} onChange={event=>setInput(event.target.value)} maxLength={4000} placeholder={`Écrivez à ${assistant.name}…`} aria-label="Votre message" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#A0A9A2]"/><button disabled={loading||!input.trim()} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#173B36] text-lg text-white disabled:opacity-40">↑</button></div><p className="mt-3 px-2 text-[9px] leading-4 text-[#9AA39B]">Les échanges de cet assistant ne sont pas enregistrés dans l'historique. Vérifiez les réponses avant toute communication ou action. Ne saisissez pas de données personnelles sensibles.</p></form>
      </section>
    </div>
  </div>;
}
