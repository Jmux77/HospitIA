"use client";

import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/brand";

const assistants = [
  { id: "general", name: "Assistant général", role: "Toutes vos questions hôtelières", icon: "✦", welcome: "Bonjour ! Je suis votre copilote hôtelier. Que souhaitez-vous préparer, comprendre ou améliorer aujourd'hui ?", prompts: ["Aide-moi à préparer le brief de l'équipe", "Comment améliorer l'accueil des clients étrangers ?", "Rédige une procédure pour les objets trouvés"] },
  { id: "frontdesk", name: "Réception", role: "Accueil, e-mails et réclamations", icon: "⌂", welcome: "Bonjour ! Je suis votre assistant réception. Je peux vous aider à répondre aux clients, préparer des messages et retrouver les bonnes procédures.", prompts: ["Réponds à un client mécontent du bruit", "Rédige un e-mail de confirmation", "Prépare une réponse pour une arrivée tardive"] },
  { id: "management", name: "Direction", role: "Organisation et pilotage", icon: "▥", welcome: "Bonjour ! Je vous accompagne dans l'organisation de l'établissement, la préparation des réunions et l'analyse de vos retours d'expérience.", prompts: ["Prépare l'ordre du jour d'une réunion", "Propose des indicateurs de satisfaction", "Aide-moi à structurer un plan d'action"] },
  { id: "sales", name: "Commercial", role: "Offres, devis et communication", icon: "↗", welcome: "Bonjour ! Je suis votre assistant commercial. Je peux vous aider à valoriser votre établissement et à préparer des propositions professionnelles.", prompts: ["Rédige une offre pour un séjour romantique", "Prépare un e-mail à une entreprise", "Présente notre offre séminaire"] },
  { id: "housekeeping", name: "Housekeeping", role: "Protocoles et coordination", icon: "▤", welcome: "Bonjour ! Je vous aide à structurer les procédures d'étage, les consignes et les supports de coordination de l'équipe housekeeping.", prompts: ["Crée une checklist de recouche", "Rédige une procédure objet oublié", "Prépare les consignes de prise de poste"] },
  { id: "guest", name: "Relation client", role: "Avis, satisfaction et fidélisation", icon: "♡", welcome: "Bonjour ! Je vous accompagne dans la relation client : réponses aux avis, messages personnalisés, satisfaction et fidélisation.", prompts: ["Réponds à un avis négatif", "Rédige un message après séjour", "Propose une action de fidélisation"] }
];

function sampleAnswer(id: string, question: string) {
  const assistant = assistants.find(item => item.id === id) || assistants[0];
  const lower = question.toLowerCase();
  if (lower.includes("avis") || lower.includes("mécontent") || lower.includes("bruit")) return "Je vous propose une réponse en trois temps : remercier le client d'avoir partagé son expérience, reconnaître précisément le désagrément sans chercher à le minimiser, puis présenter une solution ou proposer un échange direct.\n\nExemple : « Nous vous remercions d'avoir pris le temps de nous faire part de votre expérience. Nous sommes sincèrement désolés que le bruit ait perturbé votre repos. Votre remarque a été transmise à notre équipe afin que nous puissions agir. Nous serions heureux d'échanger avec vous pour trouver une réponse adaptée. »\n\nPensez à vérifier les faits et la politique commerciale de votre établissement avant l'envoi.";
  if (lower.includes("réunion") || lower.includes("brief") || lower.includes("consignes")) return "Voici une trame simple à adapter :\n\n1. Informations importantes et priorités du jour\n2. Points de vigilance pour les clients\n3. Répartition des responsabilités\n4. Situations nécessitant une coordination entre services\n5. Questions de l'équipe et validation des actions\n\nJe peux ensuite transformer cette trame en compte rendu ou en checklist.";
  return "Voici une première proposition pour votre demande :\n\n• Clarifier l'objectif et le résultat attendu.\n• Adapter le contenu au standing, au ton et aux procédures de votre établissement.\n• Vérifier les informations pratiques avant toute communication au client ou à l'équipe.\n• Prévoir la personne responsable du suivi.\n\nPour une réponse vraiment adaptée, HospitIA pourra s'appuyer sur la base de connaissances et les consignes de votre hôtel. Cette démonstration utilise une réponse illustrative : elle n'interroge pas encore un assistant métier connecté.";
}

export function DemoWorkspace() {
  const [active, setActive] = useState("general");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);
  const assistant = assistants.find(item => item.id === active) || assistants[0];

  function chooseAssistant(id: string) {
    setActive(id);
    setMessages([]);
    setQuestion("");
  }

  function sendMessage(value = question) {
    const clean = value.trim();
    if (!clean) return;
    setMessages(current => [...current, { role: "user", text: clean }, { role: "assistant", text: sampleAnswer(active, clean) }]);
    setQuestion("");
  }

  return <main className="min-h-screen bg-[#F4F3EE] text-[#173B36]">
    <div className="flex min-h-screen">
      <aside className="hidden w-[286px] shrink-0 flex-col border-r border-[#E7E3D9] bg-[#FBFAF7] p-6 lg:flex">
        <Brand />
        <div className="mt-9 rounded-2xl border border-[#E8E3D8] bg-[#F3F1E9] p-4"><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9B8052]">Démonstration</p><p className="mt-2 font-serif text-lg">Hôtel Rivage</p><p className="mt-1 text-xs text-[#7C8880]">Annecy · France</p></div>
        <p className="mb-3 mt-8 px-2 text-[9px] font-semibold uppercase tracking-[.2em] text-[#A0A59D]">Vos assistants métiers</p>
        <nav className="space-y-1">{assistants.map(item=><button key={item.id} onClick={()=>chooseAssistant(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-medium transition ${active===item.id?"bg-[#173B36] text-white shadow-lg shadow-[#173B36]/10":"text-[#64716A] hover:bg-[#F0EEE7]"}`}><span className={`grid h-8 w-8 place-items-center rounded-lg text-base ${active===item.id?"text-[#D8C39B]":"text-[#9B8052]"}`}>{item.icon}</span><span>{item.name}</span></button>)}</nav>
        <div className="mt-auto rounded-2xl bg-[#173B36] p-4 text-white"><p className="text-xs font-semibold text-[#D8C39B]">Votre espace hôtelier</p><p className="mt-2 text-xs leading-5 text-[#D0D9D4]">Découvrez comment HospitIA peut accompagner toutes vos équipes.</p><Link href="/register" className="mt-3 inline-flex rounded-full bg-[#D8C39B] px-4 py-2 text-xs font-semibold text-[#18332F]">Créer mon espace ↗</Link></div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-[#E7E3D9] bg-[#FBFAF7] px-4 py-4 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3"><div className="lg:hidden"><Brand compact /></div><div className="hidden lg:block"><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9A8B6E]">Hôtel Rivage / Espace de démonstration</p><h1 className="mt-1 font-serif text-xl">{assistant.name}</h1></div><div className="flex items-center gap-2"><span className="rounded-full border border-[#DCE8DC] bg-[#EFF5ED] px-3 py-1.5 text-[10px] font-semibold text-[#55785C]">Mode démo</span><Link href="/" className="rounded-full border border-[#E3DED2] px-3 py-2 text-xs font-semibold text-[#64716A] hover:bg-white">Quitter ↗</Link></div></div>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">{assistants.map(item=><button key={item.id} onClick={()=>chooseAssistant(item.id)} className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${active===item.id?"bg-[#173B36] text-white":"bg-[#EFEEE8] text-[#65726A]"}`}>{item.name}</button>)}</nav>
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col p-4 sm:p-7">
          <div className="mb-6 rounded-2xl border border-[#E5DCC8] bg-[#F7F1E5] px-4 py-3 text-xs leading-5 text-[#806B45]"><strong>Maquette interactive :</strong> vous échangez avec une réponse illustrative. Les messages ne sont pas envoyés à un modèle IA et ne sont pas enregistrés.</div>
          <div className="grid flex-1 gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
            <section className="flex min-h-[570px] flex-col overflow-hidden rounded-[1.7rem] border border-[#E7E3D9] bg-[#FBFAF7] shadow-sm">
              <div className="flex items-center gap-3 border-b border-[#EEEAE1] px-5 py-5 sm:px-7"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#173B36] font-serif text-xl text-[#D8C39B]">{assistant.icon}</span><div><p className="font-serif text-lg">{assistant.name}</p><p className="mt-0.5 text-xs text-[#879189]">{assistant.role}</p></div><span className="ml-auto hidden rounded-full bg-[#EFF5ED] px-3 py-1.5 text-[10px] font-semibold text-[#55785C] sm:block">Assistant sélectionné</span></div>
              <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-7">
                <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-[#EAE7DF] bg-white px-4 py-4 text-sm leading-7 text-[#43544D] shadow-sm">{assistant.welcome}</div>
                {messages.map((message,index)=><div key={index} className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-3.5 text-sm leading-7 ${message.role==="user"?"ml-auto rounded-br-sm bg-[#173B36] text-white":"rounded-bl-sm border border-[#EAE7DF] bg-white text-[#43544D] shadow-sm"}`}>{message.text}</div>)}
              </div>
              <div className="border-t border-[#EEEAE1] p-4 sm:p-5"><div className="mb-3 flex flex-wrap gap-2">{assistant.prompts.map(prompt=><button key={prompt} onClick={()=>sendMessage(prompt)} className="rounded-full border border-[#E5E1D7] bg-white px-3 py-2 text-left text-[10px] text-[#65736A] transition hover:border-[#B99A65] hover:text-[#173B36]">{prompt}</button>)}</div><form onSubmit={event=>{event.preventDefault();sendMessage();}} className="flex gap-2 rounded-full border border-[#E3DED2] bg-white p-2 pl-5"><input value={question} onChange={event=>setQuestion(event.target.value)} placeholder="Posez une question à votre assistant…" maxLength={1000} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#A0A9A2]"/><button disabled={!question.trim()} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#173B36] text-lg text-white disabled:opacity-40">↑</button></form></div>
            </section>
            <aside className="space-y-4">
              <section className="rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-5"><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9B8052]">L'approche HospitIA</p><h2 className="mt-3 font-serif text-xl">Un seul copilote, plusieurs expertises.</h2><p className="mt-2 text-xs leading-6 text-[#68756E]">Chaque assistant est spécialisé dans un métier, tout en partageant le contexte et les connaissances validées de l'établissement.</p></section>
              <section className="rounded-2xl border border-[#E7E3D9] bg-[#FBFAF7] p-5"><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9B8052]">Les principes</p><ul className="mt-3 space-y-3 text-xs leading-5 text-[#68756E]"><li>• L'hôtel garde la maîtrise de ses informations.</li><li>• Les équipes restent décisionnaires.</li><li>• HospitIA complète les logiciels existants, sans les remplacer.</li><li>• Les réponses doivent être vérifiées avant utilisation.</li></ul></section>
              <Link href="/register" className="flex items-center justify-between rounded-2xl bg-[#173B36] p-5 text-sm font-semibold text-white transition hover:bg-[#24564D]"><span>Créer mon espace hôtelier</span><span className="text-[#D8C39B]">↗</span></Link>
            </aside>
          </div>
          <footer className="mt-6 flex flex-wrap justify-between gap-3 border-t border-[#E7E3D9] pt-5 text-[10px] text-[#9AA39B]"><span>HospitIA · Hospitality Intelligence</span><span>Démonstration fictive · Aucun PMS</span></footer>
        </div>
      </section>
    </div>
  </main>;
}
