import Link from "next/link";
import { SARA } from "@/data/sara";

export const metadata = { title: "Résumé | Sara Khandelwal" };

const Job = ({ j }: { j: (typeof SARA.experience)[number] }) => (
  <div className="mb-4 break-inside-avoid">
    <h3 className="font-bold">{j.role}, {j.org}</h3>
    <p className="text-sm">{j.dates}</p>
    <ul className="list-disc pl-5">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
  </div>
);

export default function ResumePage() {
  const e = SARA.education;
  return (
    <main className="mx-auto max-w-3xl px-6 pb-16 pt-24">
      <style>{"@media print { header, footer, canvas, .no-print { display: none !important } body { background: #fff; color: #000 } }"}</style>
      <p className="no-print mb-6"><Link href="/" className="underline">Back to portfolio</Link>. Use your browser&apos;s Print to save a PDF.</p>
      <h1 className="text-3xl font-bold">{SARA.name}</h1>
      <p>{SARA.location} | {SARA.email} | {SARA.linkedin} | {SARA.github}</p>
      <h2 className="mb-2 mt-6 text-xl font-bold">Education</h2>
      <p>{e.school}. {e.degree}. {e.minors}. {e.dates}.</p>
      <p>{e.awards.join("; ")}</p>
      <h2 className="mb-2 mt-6 text-xl font-bold">Experience</h2>
      {SARA.experience.map((j) => <Job key={j.org + j.role} j={j} />)}
      <h2 className="mb-2 mt-6 text-xl font-bold">Leadership and community</h2>
      {SARA.leadership.map((j) => <Job key={j.org + j.role} j={j} />)}
      <h2 className="mb-2 mt-6 text-xl font-bold">Earlier experience</h2>
      {SARA.earlier.map((j) => <Job key={j.org + j.role} j={j} />)}
      <h2 className="mb-2 mt-6 text-xl font-bold">Skills</h2>
      {Object.entries(SARA.skills).map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}
    </main>
  );
}
