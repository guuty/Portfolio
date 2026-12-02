import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="px-[clamp(20px,4vw,64px)] py-32">
      <h1 className="text-[clamp(64px,12.5vw,220px)] font-medium leading-[0.96] tracking-[-0.065em]">
        {profile.name.first} {profile.name.last}
      </h1>

      <p className="mt-16 max-w-[22ch] text-[clamp(30px,4.4vw,72px)] font-medium leading-[1.06] tracking-[-0.04em]">
        {profile.about.statement}
      </p>

      <dl className="mt-24 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8">
        {profile.about.facts.map(([label, value]) => (
          <div key={label} className="border-t border-line py-[18px]">
            <dt className="mb-1.5 font-mono text-xs text-muted">{label}</dt>
            <dd className="text-[17px] leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
