import Link from "next/link";
import { BarChart3, CalendarCheck, Globe2, GraduationCap, MessageSquare, ShieldCheck, Star, UsersRound } from "lucide-react";

import { Footer, PublicNav, SectionTitle, CourseCard } from "@/components/lms/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { courses } from "@/data/mock";

export default function Home() {
  return (
    <div className="bg-white text-slate-950">
      <PublicNav />
      <section className="overflow-hidden border-b bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_82%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-20">
          <div>
            <Badge variant="secondary" className="mb-5">Global cohort LMS</Badge>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">Fiona Judson</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">A truly exceptional English teacher goes beyond basic grammar to spark a genuine love for literature and effective communication. By fostering a supportive and engaging classroom environment, empower students to confidently find and express their unique voices.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg"><Link href="/student">View student demo</Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/admin">View admin demo</Link></Button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-sm">
              {["2.8k learners", "42 countries", "94% completion"].map((stat) => (
                <div key={stat} className="rounded-xl border bg-white p-3 shadow-sm">{stat}</div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[420px] rounded-2xl border bg-slate-950 p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-slate-300">Live course cockpit</p><p className="text-2xl font-semibold">Today&apos;s learning flow</p></div>
              <GraduationCap className="size-8 text-emerald-300" />
            </div>
            <div className="mt-8 grid gap-4">
              {courses.slice(0, 3).map((course) => (
                <div key={course.slug} className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <div className="flex items-center justify-between"><p className="font-medium">{course.title}</p><span>{course.progress}%</span></div>
                  <div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-emerald-300" style={{ width: `${course.progress}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-6 left-8 right-8 rounded-2xl bg-white p-4 text-slate-950 shadow-xl">
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <span>Assignments</span><span>Attendance</span><span>Messages</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Featured courses" title="Cohort-ready learning experiences" text="Course cards, lesson progress, enroll states, and continuation flows are all mocked for demo polish." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{courses.slice(0, 3).map((course) => <CourseCard key={course.slug} course={course} />)}</div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Benefits" title="Everything a modern teacher dashboard needs" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [Globe2, "Teach globally", "Coordinate live classes, content drops, and cohorts across time zones."],
              [BarChart3, "See learner health", "Mock analytics reveal attendance, completion, and assignment trends."],
              [MessageSquare, "Keep students close", "Discussions, announcements, and messages make the platform feel alive."],
            ].map(([Icon, title, text]) => (
              <Card key={title as string} className="border-0 shadow-sm"><CardContent className="pt-2"><Icon className="size-7 text-slate-900" /><h3 className="mt-5 font-semibold">{title as string}</h3><p className="mt-2 text-sm text-slate-600">{text as string}</p></CardContent></Card>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        {[[UsersRound, "2,840", "students"], [CalendarCheck, "91%", "attendance"], [ShieldCheck, "128", "submitted tasks"], [Star, "4.9/5", "course rating"]].map(([Icon, value, label]) => (
          <Card key={label as string} className="border-0 text-center shadow-sm"><CardContent><Icon className="mx-auto size-6" /><p className="mt-4 text-3xl font-semibold">{value as string}</p><p className="text-sm text-slate-500">{label as string}</p></CardContent></Card>
        ))}
      </section>
      <section className="bg-slate-950 py-16 text-white">
        <SectionTitle eyebrow="Testimonials" title="Loved by ambitious learners" text="The experience is mocked, but the workflows mirror a real premium LMS." />
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 px-4 sm:px-6 md:grid-cols-3">
          {["The dashboard makes every next step obvious.", "Course progress feels polished and motivating.", "The teacher side is exactly what I expect from SaaS."].map((quote) => (
            <Card key={quote} className="border-white/10 bg-white/10 text-white shadow-none"><CardContent className="pt-2 text-sm text-slate-200">&quot;{quote}&quot;</CardContent></Card>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
