"use client";

import { createFileRoute, Link } from "@/lib/next-router-compat";
import { useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BarChart3,
  Building2,
  Check,
  ClipboardCheck,
  ShieldCheck,
  Target,
  UserCog,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroPitch from "@/assets/hero-pitch.jpg";
import Image from "next/image";
import { signOutCompletely } from "@/lib/auth";

const title = "Touchline | Player development, built around your academy";
const description =
  "A smarter workspace for soccer academies to organize player records, support coaches, and make development progress visible.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: UsersRound,
    title: "One clear player record",
    body: "Keep player details, teams, seasons, and development history together instead of scattered across spreadsheets.",
  },
  {
    icon: ClipboardCheck,
    title: "Consistent coach assessments",
    body: "Give coaches a shared framework for recording technical, tactical, physical, and personal development.",
  },
  {
    icon: BarChart3,
    title: "Progress you can follow",
    body: "Turn evaluations into useful conversations about strengths, next steps, and growth over time.",
  },
];

const roleLinks = [
  {
    label: "Super Admin",
    detail: "Platform operations",
    to: "/platform/login",
    icon: ShieldCheck,
  },
  {
    label: "Academy Owner",
    detail: "Academy workspace",
    to: "/admin/login",
    icon: Building2,
  },
  {
    label: "Academy Manager",
    detail: "Daily academy work",
    to: "/manager/login",
    icon: UserCog,
  },
  {
    label: "Coach",
    detail: "Player evaluations",
    to: "/coach/login",
    icon: ClipboardCheck,
  },
] as const;

const packages = [
  {
    name: "Starter",
    price: "KES 3,000",
    description: "A focused starting point for small academies building consistent player records.",
    features: [
      "Up to 50 players",
      "Player profiles and evaluations",
      "Up to 5 coach accounts",
      "1 Academy Manager",
      "Academy dashboard",
    ],
  },
  {
    name: "Standard",
    price: "KES 5,000",
    description: "More room and more insight for academies growing their programme.",
    features: [
      "Up to 100 players",
      "Everything in Starter",
      "Up to 15 coach accounts",
      "Up to 3 Academy Managers",
      "Reports and activity history",
    ],
    featured: true,
  },
  {
    name: "Pro",
    price: "KES 7,000",
    description: "The highest capacity for established academies that want the complete system.",
    features: [
      "Unlimited players",
      "Everything in Standard",
      "Up to 20 coach accounts",
      "Up to 5 Academy Managers",
      "Player development trends and progress tracking",
      "Team, category, season, and coach comparisons",
      "Advanced PDF, CSV, and academy exports",
      "Coach activity insights",
      "Priority support and onboarding assistance",
    ],
  },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-glow">
        <Image
          src="/touchline-logo.jpeg"
          alt="Touchline logo"
          width={40}
          height={40}
          className="h-full w-full object-cover"
        />
      </span>
      <span
        className={`font-display text-lg font-semibold tracking-[0.12em] uppercase ${light ? "text-white" : "text-foreground"}`}
      >
        Touchline
      </span>
    </span>
  );
}

function Landing() {
  useEffect(() => {
    void signOutCompletely();
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      <header className="tl-site-header sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" aria-label="Touchline home">
            <Brand />
          </Link>
          <nav className="tl-site-nav hidden items-center gap-7 text-sm lg:flex xl:gap-8">
            <a
              href="#platform"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Platform
            </a>
            <a
              href="#workflow"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              How it works
            </a>
            <a
              href="#packages"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Packages
            </a>
            <a
              href="#built-for"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              For academies
            </a>
            <a
              href="#sign-in"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign in
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="lg:hidden">
              <a href="#sign-in">Sign in</a>
            </Button>
            <Button asChild className="gap-2 px-3 text-xs sm:px-4 sm:text-sm">
              <Link to="/onboard">
                <span className="sm:hidden">Start</span>
                <span className="hidden sm:inline">Start an academy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="tl-hero relative isolate min-h-[650px] overflow-hidden sm:min-h-[720px]">
          <Image
            src={heroPitch}
            alt="A football pitch ready for training"
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="tl-hero-shade absolute inset-0 -z-10" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background/55" />
          <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-20 sm:min-h-[720px] sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
            <div className="max-w-2xl">
              <div className="tl-kicker inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.19em] uppercase">
                <span className="bg-primary h-1.5 w-1.5 rounded-full" /> Player development,
                connected
              </div>
              <h1 className="font-display mt-7 max-w-2xl text-5xl leading-[0.93] tracking-[-0.035em] uppercase sm:text-6xl lg:text-[5.5rem] xl:text-8xl">
                Better records.
                <br />
                <span className="text-gradient-gold">Better player</span>
                <br />
                development.
              </h1>
              <p className="text-foreground/78 mt-7 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
                Touchline gives soccer academies a focused place to organize player information,
                guide coach evaluations, and keep every development conversation moving forward—with
                clear access for platform teams, academy owners, managers, and coaches.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg" className="gap-2 px-5 text-sm sm:text-base">
                  <Link to="/onboard">
                    Start your free 14-day trial <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/25 bg-white/5 gap-2 px-5 text-sm text-white hover:bg-white/10 hover:text-white sm:text-base"
                >
                  <a href="#packages">
                    Explore packages <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              <p className="text-muted-foreground mt-4 flex items-center gap-2 text-xs sm:text-sm">
                <ShieldCheck className="text-accent h-4 w-4 shrink-0" /> No payment details required
                to create your trial workspace.
              </p>
              <div className="text-muted-foreground mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
                <span className="flex items-center gap-2">
                  <Check className="text-primary h-4 w-4" /> Player profiles
                </span>
                <span className="flex items-center gap-2">
                  <Check className="text-primary h-4 w-4" /> Structured evaluations
                </span>
                <span className="flex items-center gap-2">
                  <Check className="text-primary h-4 w-4" /> Development history
                </span>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute -inset-8 rounded-[2rem] bg-primary/10 blur-3xl" />
              <Card className="tl-preview-card relative border-white/15 backdrop-blur-xl">
                <CardContent className="p-7">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
                        Development snapshot
                      </p>
                      <h2 className="font-display mt-2 text-2xl tracking-wide uppercase">
                        Player progress
                      </h2>
                    </div>
                    <span className="bg-primary/15 text-primary rounded-lg p-2">
                      <Activity className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="border-border/70 mt-7 rounded-xl border bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-xs">Overall development</p>
                        <p className="font-display mt-1 text-4xl">
                          8.4<span className="text-muted-foreground text-base"> / 10</span>
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                        Season review
                      </span>
                    </div>
                    <div className="mt-5 space-y-3">
                      {[
                        ["Technical", 88],
                        ["Tactical", 76],
                        ["Physical", 82],
                        ["Mindset", 91],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <div className="mb-1.5 flex justify-between text-xs">
                            <span className="text-muted-foreground">{label}</span>
                            <span>{Math.round(Number(value) / 10) / 10}</span>
                          </div>
                          <div className="bg-muted h-1.5 overflow-hidden rounded-full">
                            <div
                              className="bg-gradient-pitch h-full rounded-full"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="bg-muted/60 rounded-xl p-4">
                      <p className="text-muted-foreground text-xs">Coach feedback</p>
                      <p className="mt-2 text-sm font-medium">Strong first touch</p>
                    </div>
                    <div className="bg-muted/60 rounded-xl p-4">
                      <p className="text-muted-foreground text-xs">Next focus</p>
                      <p className="mt-2 text-sm font-medium">Scan before receiving</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-5 text-[10px]">
                    Illustrative product preview
                  </p>
                </CardContent>
              </Card>
              <div className="bg-background/90 border-border/70 absolute -bottom-8 -left-10 flex items-center gap-3 rounded-xl border px-4 py-3 shadow-elevated backdrop-blur">
                <span className="bg-primary/15 text-primary rounded-lg p-2">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold">Built for academy teams</span>
                  <span className="text-muted-foreground text-[10px]">
                    Coaches and administrators, together
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="sign-in" className="scroll-mt-20 border-y border-border/60 bg-card/35">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
            <div className="max-w-sm shrink-0">
              <p className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
                Already on Touchline?
              </p>
              <h2 className="font-display mt-2 text-2xl tracking-wide uppercase">
                Choose your portal.
              </h2>
            </div>
            <div className="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {roleLinks.map((portal) => (
                <Link
                  key={portal.to}
                  to={portal.to}
                  className="tl-signin-card group flex min-w-0 items-center gap-3 rounded-2xl p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <portal.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{portal.label}</span>
                    <span className="text-muted-foreground mt-0.5 block truncate text-xs">
                      {portal.detail}
                    </span>
                  </span>
                  <ArrowUpRight className="text-muted-foreground h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="platform" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-2xl">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
              The platform
            </p>
            <h2 className="font-display mt-4 text-3xl leading-tight tracking-wide uppercase sm:text-5xl">
              A stronger system for the work behind every great player.
            </h2>
            <p className="text-muted-foreground mt-5 max-w-xl leading-7">
              Spend less time chasing information and more time helping players take their next
              step.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="tl-feature-card bg-gradient-panel border-border/70 transition-transform duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-7">
                  <span className="bg-primary/15 text-primary flex h-12 w-12 items-center justify-center rounded-xl">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <p className="text-muted-foreground mt-7 text-xs tracking-widest">0{index + 1}</p>
                  <h3 className="font-display mt-2 text-xl tracking-wide uppercase">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-6">{feature.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="packages" className="border-border/60 border-y bg-card/40">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
                Plans for every academy
              </p>
              <h2 className="font-display mt-4 text-3xl leading-tight tracking-wide uppercase sm:text-5xl">
                Start with a 14-day trial. Grow at your pace.
              </h2>
              <p className="text-muted-foreground mt-5 leading-7">
                Create your academy workspace and explore Touchline for 14 days. When your trial is
                complete, choose the package that fits your player and coaching capacity. Every
                package keeps your academy organized; higher plans unlock more room and more tools.
              </p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {packages.map((plan) => (
                <Card
                  key={plan.name}
                  className={`tl-plan-card relative flex flex-col border-border/70 bg-gradient-panel ${
                    plan.featured ? "ring-primary/60 shadow-glow ring-2" : ""
                  }`}
                >
                  {plan.featured && (
                    <span className="bg-primary text-primary-foreground absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase">
                      Most popular
                    </span>
                  )}
                  <CardContent className="flex flex-1 flex-col p-7">
                    <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">
                      {plan.name}
                    </p>
                    <p className="font-display mt-4 text-3xl tracking-wide">{plan.price}</p>
                    <p className="text-muted-foreground mt-1 text-xs">per month</p>
                    <p className="text-muted-foreground mt-5 min-h-12 text-sm leading-6">
                      {plan.description}
                    </p>
                    <div className="border-border/70 mt-6 space-y-3 border-t pt-6">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2 text-sm">
                          <Check className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      asChild
                      variant={plan.featured ? "default" : "outline"}
                      className="mt-8 w-full gap-2"
                    >
                      <Link to="/onboard">
                        Start with a trial <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                ["01", "Create your workspace", "Set up your academy and invite your team."],
                [
                  "02",
                  "Explore for 14 days",
                  "Use player profiles, evaluations, and your academy dashboard.",
                ],
                [
                  "03",
                  "Choose your package",
                  "Upgrade to Starter, Standard, or Pro when you are ready.",
                ],
              ].map(([number, heading, text]) => (
                <div
                  key={number}
                  className="tl-step-card border-border/70 bg-background/70 flex gap-4 rounded-2xl border p-5"
                >
                  <span className="font-display text-primary text-xl">{number}</span>
                  <div>
                    <h3 className="font-display tracking-wide uppercase">{heading}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-6">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="border-border/60 border-y bg-card/40">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
                A simple rhythm
              </p>
              <h2 className="font-display mt-4 text-3xl tracking-wide uppercase sm:text-5xl">
                From first profile to next-season progress.
              </h2>
              <p className="text-muted-foreground mt-5 max-w-xl leading-7">
                A practical workflow helps your staff build a clearer picture of each player, one
                assessment at a time.
              </p>
              <Button asChild className="mt-8 gap-2">
                <Link to="/coach/login">
                  Coach login <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="space-y-4">
              {[
                [
                  "01",
                  "Build the player record",
                  "Capture the essential details in one organized profile.",
                ],
                [
                  "02",
                  "Evaluate with a shared framework",
                  "Record observations across the areas your academy values.",
                ],
                [
                  "03",
                  "Keep the development story",
                  "Use history and coach feedback to inform the next conversation.",
                ],
              ].map(([number, heading, text]) => (
                <div
                  key={number}
                  className="tl-step-card border-border/70 bg-background/70 flex gap-5 rounded-2xl border p-5 sm:p-6"
                >
                  <span className="font-display text-primary text-2xl">{number}</span>
                  <div>
                    <h3 className="font-display tracking-wide uppercase">{heading}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-6">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="built-for" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="tl-cta-panel shadow-elevated relative overflow-hidden rounded-3xl border p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative max-w-3xl">
              <span className="bg-primary/15 text-primary inline-flex rounded-lg p-3">
                <Target className="h-5 w-5" />
              </span>
              <p className="text-primary mt-6 text-xs font-semibold tracking-[0.2em] uppercase">
                For soccer academies
              </p>
              <h2 className="font-display mt-3 text-3xl leading-tight tracking-wide uppercase sm:text-5xl">
                Make player development part of your everyday playbook.
              </h2>
              <p className="text-muted-foreground mt-5 max-w-2xl leading-7">
                Bring administrators and coaches into one consistent process—so every player gets
                thoughtful attention and a clearer path forward.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="gap-2">
                  <Link to="/onboard">
                    Create an academy workspace <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/admin/login">Academy Owner login</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-border/60 border-t bg-card/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <Brand />
            <p className="text-muted-foreground mt-2 text-xs">Player development, connected.</p>
          </div>
          <div className="text-muted-foreground flex items-center gap-5 text-xs">
            <a href="#platform" className="hover:text-foreground">
              Platform
            </a>
            <a href="#workflow" className="hover:text-foreground">
              How it works
            </a>
            <a href="#packages" className="hover:text-foreground">
              Packages
            </a>
            <Link to="/platform/login" className="hover:text-foreground">
              Super Admin login
            </Link>
            <span>© {new Date().getFullYear()} Touchline</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Route.component;
