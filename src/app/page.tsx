import Link from "next/link";
import { Brand } from "@/components/brand";

const assistants = [
  { number: "01", icon: "✧", title: "Réception", text: "Préparez vos réponses aux clients, traitez les réclamations et retrouvez instantanément les procédures d'accueil." },
  { number: "02", icon: "⌂", title: "Direction", text: "Structurez vos décisions, préparez vos réunions, analysez les retours clients et clarifiez vos priorités." },
  { number: "03", icon: "↗", title: "Commercial", text: "Rédigez des propositions, des devis, des offres et des communications adaptées à votre établissement." },
  { number: "04", icon: "▤", title: "Housekeeping", text: "Retrouvez les protocoles, préparez les consignes et facilitez la coordination entre les équipes." },
  { number: "05", icon: "♡", title: "Relation client", text: "Répondez aux avis, personnalisez vos messages et améliorez l'expérience avant, pendant et après le séjour." },
  { number: "06", icon: "文", title: "Assistant général", text: "Posez vos questions librement : HospitIA vous aide sur les sujets transversaux de l'hôtellerie." }
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F3] text-[#172C2B]">
      <header className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 lg:px-12">
        <Brand />
        <nav className="flex items-center gap-3 sm:gap-7">
          <Link href="/demo" className="hidden text-sm font-medium text-[#52615C] transition hover:text-[#172C2B] sm:inline">Découvrir</Link>
          <Link href="/login" className="hidden text-sm font-medium text-[#52615C] transition hover:text-[#172C2B] sm:inline">Connexion</Link>
          <Link href="/register" className="rounded-full bg-[#173B36] px-5 py-3 text-xs font-semibold tracking-wide text-white shadow-lg shadow-[#173B36]/10 transition hover:-translate-y-0.5 hover:bg-[#24564D] sm:text-sm">Créer mon espace <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <section className="relative isolate overflow-hidden bg-[#132F2D] text-white">
        <div className="absolute inset-0 -z-10 opacity-25" style={{backgroundImage:"radial-gradient(circle at 75% 30%, #B99A65 0, transparent 30%), radial-gradient(circle at 10% 100%, #47796B 0, transparent 36%)"}} />
        <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-12 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.28em] text-[#D8C39B]"><span className="h-px w-8 bg-[#B99A65]"/> L'intelligence au service de l'hospitalité</div>
            <h1 className="mt-8 font-serif text-[clamp(3.2rem,6.3vw,6.4rem)] leading-[.99] tracking-[-.045em]">Votre équipe.<br/><span className="text-[#D8C39B]">Un assistant en plus.</span></h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#D0D9D4] sm:text-lg">HospitIA est le copilote IA des professionnels de l'hôtellerie. Un assistant généraliste, épaulé par des spécialistes de la réception, de la direction, du commercial, du housekeeping et de la relation client.</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/demo" className="rounded-full bg-[#D8C39B] px-7 py-4 text-sm font-semibold text-[#18332F] shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:bg-[#E5D2AD]">Explorer la démonstration <span aria-hidden="true">↗</span></Link>
              <Link href="/register" className="rounded-full border border-white/25 px-7 py-4 text-sm font-medium text-white transition hover:border-white/60 hover:bg-white/5">Créer mon espace</Link>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-[11px] uppercase tracking-[.16em] text-[#B9C8C0]"><span>Un seul espace de travail</span><span>Plusieurs expertises IA</span><span>Conçu pour les hôteliers</span></div>
          </div>

          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="absolute -inset-8 rounded-[3rem] bg-[#B99A65]/10 blur-3xl"/>
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[.07] p-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-5">
              <div className="rounded-[1.4rem] bg-[#FBFAF7] p-5 text-[#172C2B] sm:p-7">
                <div className="flex items-center justify-between border-b border-[#E8E5DC] pb-5">
                  <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#173B36] font-serif text-xl text-[#D8C39B]">H</span><div><p className="font-serif text-lg">HospitIA · Assistant</p><p className="mt-0.5 text-[10px] uppercase tracking-[.14em] text-[#84918A]">Espace de travail hôtelier</p></div></div>
                  <span className="flex items-center gap-2 rounded-full bg-[#EAF1E9] px-3 py-1.5 text-[10px] font-semibold text-[#426D55]"><span className="h-1.5 w-1.5 rounded-full bg-[#6D9A76]"/> En ligne</span>
                </div>
                <div className="py-6"><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#9B8052]">Assistant · Réception</p><div className="mt-4 ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-[#173B36] px-4 py-3.5 text-sm leading-6 text-white">Aide-moi à répondre à un client mécontent à cause du bruit dans sa chambre.</div><div className="mt-4 max-w-[94%] rounded-2xl rounded-bl-sm border border-[#EAE7DF] bg-white px-4 py-4 text-sm leading-6 text-[#43544D] shadow-sm">Bien sûr. Je peux vous proposer une réponse empathique, professionnelle et adaptée à la politique de votre établissement. Souhaitez-vous également préparer une proposition de geste commercial ?</div></div>
                <div className="flex items-center justify-between rounded-full border border-[#E7E4DB] bg-white py-2 pl-5 pr-2"><span className="text-xs text-[#9BA49E]">Posez votre question à HospitIA…</span><span className="grid h-9 w-9 place-items-center rounded-full bg-[#173B36] text-sm text-white">↑</span></div>
                <div className="mt-5 flex flex-wrap gap-2">{["Réception","Direction","Commercial","Housekeeping"].map(label=><span key={label} className="rounded-full bg-[#F0EEE7] px-3 py-1.5 text-[10px] font-medium text-[#65736A]">{label}</span>)}</div>
              </div>
            </div>
            <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/15 bg-[#24443E] px-5 py-4 shadow-xl sm:block"><p className="font-serif text-2xl text-[#E1CDA7]">1 espace</p><p className="mt-1 text-[9px] uppercase tracking-[.16em] text-[#C2D0C8]">Toutes vos expertises</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#9B8052]">Une intelligence, plusieurs métiers</p><h2 className="mt-5 max-w-md font-serif text-4xl leading-tight tracking-tight text-[#173B36] sm:text-5xl">Le bon assistant pour chaque moment.</h2></div>
          <div className="max-w-2xl self-end"><p className="text-base leading-8 text-[#64716B]">Chaque équipe a ses enjeux, son vocabulaire et ses priorités. Retrouvez plusieurs assistants spécialisés dans une seule interface, avec une connaissance commune de votre établissement et de ses consignes.</p></div>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border border-[#E5E1D7] bg-[#E5E1D7] sm:grid-cols-2 lg:grid-cols-3">
          {assistants.map((assistant) => <article key={assistant.number} className="group bg-[#FBFAF7] p-7 transition hover:bg-white sm:p-9">
            <div className="flex items-center justify-between"><span className="font-serif text-sm text-[#A58B5F]">{assistant.number}</span><span className="grid h-11 w-11 place-items-center rounded-full border border-[#E5E1D7] font-serif text-xl text-[#8D7955] transition group-hover:border-[#173B36] group-hover:bg-[#173B36] group-hover:text-[#E2D0AA]">{assistant.icon}</span></div>
            <h3 className="mt-8 font-serif text-2xl text-[#173B36]">{assistant.title}</h3><p className="mt-3 text-sm leading-7 text-[#6D7972]">{assistant.text}</p>
          </article>)}
        </div>
      </section>

      <section className="bg-[#EDEBE3] px-6 py-20 lg:px-12 lg:py-24"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-center"><div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#9B8052]">Un copilote, pas un PMS</p><h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-[#173B36] sm:text-4xl">Vos outils restent les vôtres. HospitIA aide vos équipes à mieux travailler.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#68756E]">HospitIA ne remplace pas votre logiciel hôtelier. Il apporte une couche d'intelligence pour rédiger, analyser, rechercher, organiser et préparer vos actions au quotidien.</p></div><Link href="/demo" className="inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-[#173B36] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#24564D]">Découvrir HospitIA <span>↗</span></Link></div></section>

      <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-6 py-8 text-xs text-[#7D8982] lg:px-12"><Brand compact/><span>© {new Date().getFullYear()} HospitIA · Hospitality Intelligence</span><div className="flex gap-5"><Link href="/demo" className="transition hover:text-[#173B36]">Démonstration</Link><Link href="/login" className="transition hover:text-[#173B36]">Connexion</Link></div></footer>
    </main>
  );
}
