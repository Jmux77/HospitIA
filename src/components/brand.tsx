import Link from "next/link";

export function Brand({compact=false}:{compact?:boolean}) {
  return <Link href="/" className="inline-flex items-center gap-3" aria-label="HospitIA — accueil">
    <span className="grid h-10 w-10 place-items-center rounded-full border border-[#B99A65]/60 bg-[#173B36] font-serif text-xl font-medium text-[#D8C39B] shadow-sm">H</span>
    <span className="block">
      <span className="block font-serif text-[21px] leading-tight tracking-[-.025em] text-[#173B36]">HospitIA</span>
      {!compact&&<span className="mt-1 block text-[9px] font-semibold tracking-[.2em] text-[#8A948D]">HOSPITALITY INTELLIGENCE</span>}
    </span>
  </Link>;
}
