import {
  ArrowUpRight,
  Code2,
  Github,
  Layers3,
  Mail,
  MapPin,
  MonitorSmartphone,
  Sparkles
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "shadcn/ui",
  "Tailwind CSS",
  "ESLint",
  "Prettier",
  "Autoprefixer"
];

const projects = [
  {
    title: "SaaS Dashboard",
    description:
      "A responsive analytics dashboard with reusable chart panels, dense data tables, and accessible command flows.",
    tags: ["Next.js", "Tailwind", "UI Systems"]
  },
  {
    title: "Commerce Experience",
    description:
      "A polished storefront interface focused on product discovery, filtering, cart interactions, and fast page transitions.",
    tags: ["React", "Performance", "Responsive"]
  },
  {
    title: "Portfolio CMS",
    description:
      "A clean content workflow for publishing case studies, project notes, and profile updates without layout drift.",
    tags: ["TypeScript", "Content", "Design"]
  }
];

const stats = [
  { label: "Core focus", value: "Frontend" },
  { label: "Primary stack", value: "Next.js" },
  { label: "UI approach", value: "Accessible" }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a className="text-sm font-semibold" href="#">
            Portfolio
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a className="transition hover:text-foreground" href="#about">
              About
            </a>
            <a className="transition hover:text-foreground" href="#projects">
              Projects
            </a>
            <a className="transition hover:text-foreground" href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <section className="border-b">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
          <div className="space-y-7">
            <Badge variant="secondary" className="gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              Available for frontend work
            </Badge>

            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl md:text-6xl">
                Frontend Developer building refined web interfaces.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                I create fast, accessible, and maintainable products with
                Next.js, shadcn/ui, and Tailwind CSS. My work focuses on clear
                interaction design, clean component systems, and production
                ready implementation.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#projects">
                  View Projects
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="mailto:hello@example.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <Badge key={technology} variant="outline">
                  {technology}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="shadow-soft">
              <CardHeader>
                <CardDescription>Profile</CardDescription>
                <CardTitle className="text-2xl">About Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="leading-7 text-muted-foreground">
                  I turn product ideas into polished frontend experiences with
                  thoughtful layouts, reliable components, and careful attention
                  to detail across desktop and mobile.
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  Based in Vietnam, working remotely
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-3">
              {stats.map((item) => (
                <div
                  className="rounded-lg border bg-card p-4 text-card-foreground"
                  key={item.label}
                >
                  <div className="text-sm text-muted-foreground">
                    {item.label}
                  </div>
                  <div className="mt-2 text-base font-semibold">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-b bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-normal">
              What I Do
            </h2>
            <p className="leading-7 text-muted-foreground">
              I build the interface layer where product goals, visual design,
              and engineering constraints meet.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 md:col-span-2">
            <Card>
              <CardHeader>
                <MonitorSmartphone className="mb-2 h-6 w-6 text-primary" />
                <CardTitle>Responsive UI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  Interfaces that stay usable, balanced, and readable on every
                  practical viewport.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Layers3 className="mb-2 h-6 w-6 text-primary" />
                <CardTitle>Component Systems</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  Reusable patterns built with shadcn/ui conventions and
                  Tailwind utilities.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Code2 className="mb-2 h-6 w-6 text-primary" />
                <CardTitle>Clean Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  Type-safe code, consistent formatting, linting, and production
                  oriented structure.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b" id="projects">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">
                Featured Projects
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                Replace these examples with your real case studies, links, and
                outcomes when you are ready.
              </p>
            </div>
            <Button asChild variant="outline">
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.title}>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white" id="contact">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-normal">
              Let&apos;s Build Something Useful
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Send a message for frontend implementation, design system work, or
              a Next.js project build.
            </p>
          </div>

          <Card className="shadow-soft">
            <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Email</div>
                <a
                  className="mt-1 block text-lg font-semibold"
                  href="mailto:hello@example.com"
                >
                  hello@example.com
                </a>
              </div>
              <Button asChild>
                <a href="mailto:hello@example.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Start Conversation
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
