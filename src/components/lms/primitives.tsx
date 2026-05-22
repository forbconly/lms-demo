import Link from "next/link";
import type React from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Bell, BookOpen, CheckCircle2, Search, Sparkles, UserRound } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Course } from "@/types/lms";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold">
      <span className="flex size-9 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
        <BookOpen className="size-4" />
      </span>
      <span>MentorLuxe</span>
    </Link>
  );
}

export function PublicNav() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-slate-600 md:flex">
          {["Home", "Courses", "About", "Contact"].map((item) => (
            <Link key={item} href={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="transition hover:text-slate-950">
              {item}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Start free</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-slate-300">A polished frontend-only LMS demo for global cohorts, coursework, discussions, and teacher operations.</p>
        </div>
        <div className="text-sm text-slate-300">
          <p className="font-medium text-white">Platform</p>
          <div className="mt-3 grid gap-2">
            <Link href="/courses">Courses</Link>
            <Link href="/student">Student dashboard</Link>
            <Link href="/admin">Admin dashboard</Link>
          </div>
        </div>
        <div className="text-sm text-slate-300">
          <p className="font-medium text-white">Demo note</p>
          <p className="mt-3">All content, roles, uploads, and analytics are mocked hardcoded UI states.</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionTitle({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? <Badge variant="secondary" className="mb-3">{eyebrow}</Badge> : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      {text ? <p className="mt-3 text-slate-600">{text}</p> : null}
    </div>
  );
}

export function CourseCard({ course, href = "/student/courses/global-product-strategy", compact = false }: { course: Course; href?: string; compact?: boolean }) {
  return (
    <Card className="border-0 shadow-sm ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:shadow-xl">
      <div className={cn("mx-4 mt-4 rounded-xl bg-gradient-to-br p-5 text-white shadow-inner", course.color)}>
        <div className="flex items-center justify-between text-xs">
          <span>{course.level}</span>
          <Sparkles className="size-4" />
        </div>
        <div className="mt-10 h-14 rounded-lg border border-white/30 bg-white/20 p-3 backdrop-blur">
          <div className="h-2 w-2/3 rounded-full bg-white/80" />
          <div className="mt-3 h-2 w-1/2 rounded-full bg-white/50" />
        </div>
      </div>
      <CardHeader>
        <CardTitle>{course.title}</CardTitle>
        <CardDescription>{course.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2 text-xs text-slate-500">
          <Badge variant="secondary">{course.instructor}</Badge>
          <Badge variant="outline">{course.duration}</Badge>
          <Badge variant="outline">{course.lessons} lessons</Badge>
        </div>
        <div>
          <div className="mb-2 flex justify-between text-xs text-slate-500">
            <span>{compact ? "Completion" : "Progress preview"}</span>
            <span>{course.progress}%</span>
          </div>
          <Progress value={course.progress} className="h-2" />
        </div>
        <Button asChild className="w-full">
          <Link href={href}>{compact ? "Continue learning" : "Enroll now"} <ArrowRight className="size-4" /></Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export function MetricCard({ label, value, icon: Icon, tone = "bg-white" }: { label: string; value: string; icon: LucideIcon; tone?: string }) {
  return (
    <Card className={cn("border-0 shadow-sm ring-1 ring-slate-200/70", tone)}>
      <CardContent className="flex items-center justify-between pt-2">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-950">{value}</p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-xl bg-slate-950 text-white">
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  );
}

export function DashboardShell({ role, nav, children }: { role: "Student" | "Admin"; nav: { label: string; href: string; icon: LucideIcon }[]; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r bg-white p-4 lg:block">
        <Logo />
        <Badge className="mt-5 bg-slate-950">{role} workspace</Badge>
        <nav className="mt-8 grid gap-1">
          {nav.map(({ label, href, icon: Icon }) => (
            <Link key={label} href={href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-950">
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-slate-950 p-4 text-white">
          <p className="text-sm font-medium">Role switch</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button asChild size="sm" variant={role === "Student" ? "secondary" : "ghost"}>
              <Link href="/student">Student</Link>
            </Button>
            <Button asChild size="sm" variant={role === "Admin" ? "secondary" : "ghost"}>
              <Link href="/admin">Admin</Link>
            </Button>
          </div>
        </div>
      </aside>
      <main className="lg:pl-72">
        <div className="sticky top-0 z-20 border-b bg-white/85 px-4 py-3 backdrop-blur lg:px-8">
          <div className="flex items-center gap-3">
            <Input placeholder="Search courses, students, assignments..." className="h-10 max-w-xl bg-slate-50" />
            <Button size="icon" variant="outline" aria-label="Search"><Search className="size-4" /></Button>
            <Button size="icon" variant="outline" aria-label="Notifications"><Bell className="size-4" /></Button>
            <Avatar className="ml-auto">
              <AvatarFallback><UserRound className="size-4" /></AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="p-4 lg:p-8">{children}</div>
      </main>
    </div>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <Card className="border-dashed bg-slate-50">
      <CardContent className="grid place-items-center py-10 text-center">
        <CheckCircle2 className="size-10 text-emerald-500" />
        <h3 className="mt-3 font-semibold">{title}</h3>
        <p className="mt-1 max-w-md text-sm text-slate-500">{text}</p>
      </CardContent>
    </Card>
  );
}
