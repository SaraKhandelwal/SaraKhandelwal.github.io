import Link from "next/link";
import { ReactNode } from "react";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { SARA } from "./sara";

export type Skill = { title: string; bg: string; fg: string; icon: ReactNode };

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

const chip = (title: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-xs font-bold">{title.slice(0, 2)}</span>,
});

const projects: Project[] = SARA.projects.map((p) => ({
  id: p.id,
  category: p.subtitle,
  title: p.title,
  src: `/assets/projects-screenshots/sara/${p.id}.png`,
  screenshots: [],
  skills: { frontend: p.tags.map(chip), backend: [] },
  live: p.site ?? "",
  github: p.repo,
  content: (
    <div>
      <TypographyP className="font-mono">{p.question}</TypographyP>
      {[
        ["Problem", p.problem],
        ["My contribution", p.contribution],
        ["Approach", p.approach],
        ["Finding", p.finding],
        ["Limitation", p.limitation],
        ["Next step", p.next],
      ].map(([heading, text]) => (
        <section key={heading}>
          <TypographyH3 className="my-4 mt-8">{heading}</TypographyH3>
          <p className="font-mono">{text}</p>
        </section>
      ))}
      {p.sample && (
        <p className="mt-8">
          <Link className="underline" href={p.sample} target="_blank">Open sample report</Link>
        </p>
      )}
    </div>
  ),
}));

export default projects;
