import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, CirclePlay } from "lucide-react";
import { repos, repoModeLabel, miniVLA } from "@/content/projects";
import { siteConfig } from "@/content/siteConfig";
import { Container } from "@/components/ui";
import { RepoCard } from "@/components/Cards";
import { MiniVLALinks } from "@/components/MiniVLALinks";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects & Code",
  description: "Research software and teaching repositories: Unitree Go2 and G1 in MuJoCo, MiniVLA, SLAM, Franka Panda gesture control, action grammars, LLM-driven HRI, ROS 2 MoveIt and kinematics examples.",
  alternates: { canonical: "/projects/" },
};

const groups = [
  { id: "research-software", category: "robotics", title: "Robot systems" },
  { id: "teaching-code", category: "teaching", title: "Robotics labs" },
  { id: "applied-ai", category: "ai", title: "Applied AI" },
];

export default function ProjectsPage() {
  const featured = repos.find((r) => r.id === "minivla")!;
  return (
    <div className="bg-white">
      <Container className="pt-28 sm:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Projects &amp; Code</h1>
          <a href={siteConfig.links.github} className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-700">
            github.com/sh1755 <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <section id="minivla" aria-labelledby="mini-title" className="grid items-center gap-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-14">
          <div>
            <p className="label flex items-center gap-3 text-blue-700"><span className="h-px w-9 bg-blue-600" />Featured project</p>
            <h2 id="mini-title" className="mt-5 text-6xl font-semibold tracking-[-0.06em] sm:text-7xl">Mini<span className="text-blue-600">VLA</span></h2>
            <p className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">Learning to grasp from demonstrations</p>
            <p className="mt-4 max-w-lg leading-relaxed text-slate-600">
              “Pick up the blue cube.” MiniVLA uses the instruction, a camera image and the gripper’s position to predict how to move and when to close the gripper.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
              The model completes picks in PyBullet. The Franka Panda lab video shows a human-guided demonstration used for validation.
            </p>
            <div className="mt-7"><MiniVLALinks /></div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {featured.links?.map(({ label, href }) => (
                <a key={href} href={href} className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-blue-700 hover:underline">
                  {label} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
          <figure>
            <a href={miniVLA.website} aria-label="Visit the MiniVLA project website" className="group block overflow-hidden rounded-3xl bg-slate-100">
              <Image src={asset("/minivla-arm.webp")} width={1280} height={1174} priority
                alt="Illustration of a robot arm reaching for a blue cube among five coloured cubes"
                className="mx-auto h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
            </a>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-slate-500">Illustration · Five-colour picking task</span>
              <a href={miniVLA.website + "#lab"} className="inline-flex items-center gap-2 font-medium text-blue-700 hover:underline">
                <CirclePlay aria-hidden className="h-4 w-4" /> Watch lab demo
              </a>
            </figcaption>
          </figure>
        </section>
        <nav aria-label="Project categories" className="flex flex-wrap gap-x-7 gap-y-3 border-y border-slate-200 py-5 text-sm font-medium">
          {[...groups, { id: "all", title: "All repositories" }].map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 text-slate-700 hover:text-blue-700">
              {title} <ArrowDown className="h-4 w-4 text-blue-600" aria-hidden />
            </a>
          ))}
        </nav>
        {groups.map(({ id, category, title }) => (
          <section key={id} aria-labelledby={id} className="py-12 sm:py-16">
            <h2 id={id} className="text-3xl font-semibold tracking-tight">{title}</h2>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {repos.filter((r) => r.category === category && r.id !== featured.id).map((r) => (
                <div key={r.id} className={r.video ? "md:col-span-2" : "min-w-0"}>
                  <RepoCard r={r} large={Boolean(r.video)} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </Container>
      <section id="all" aria-labelledby="all-repos" className="border-t border-paper-line bg-white">
        <Container className="py-20">
          <h2 id="all-repos" className="text-2xl font-semibold tracking-tight">
            All repositories
          </h2>
          <p className="mt-2 text-sm text-slate-500">Browse the tools and source code for each project.</p>
          <div className="relative mt-8 overflow-x-auto rounded-xl bg-white ring-1 ring-paper-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-paper-line text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Repository
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Type
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Main tools
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    <span className="sr-only">Link</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-line">
                {repos.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">{r.title}</p>
                      <p className="font-mono text-xs text-slate-500">{r.name}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{repoModeLabel[r.mode]}</td>
                    <td className="px-5 py-4 text-slate-600">{r.tags.slice(0, 3).join(", ")}</td>
                    <td className="px-5 py-4 text-right">
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-signal-deep hover:underline">
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        <span className="sr-only"> repository {r.name} (opens in a new tab)</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>
    </div>
  );
}

