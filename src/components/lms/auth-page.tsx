import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";

import { Logo } from "@/components/lms/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthPage({ mode }: { mode: "login" | "signup" | "forgot" }) {
  const copy = {
    login: ["Welcome back", "Access your courses and dashboards.", "Login"],
    signup: ["Create your learner account", "Join the global cohort experience.", "Create account"],
    forgot: ["Reset your password", "Enter your email to receive reset instructions.", "Send reset link"],
  }[mode];

  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-2">
      <section className="hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo />
        <div>
          <div className="mb-8 flex size-16 items-center justify-center rounded-2xl bg-white/10">
            <BookOpen className="size-8 text-emerald-300" />
          </div>
          <h1 className="max-w-lg text-5xl font-semibold tracking-tight">Premium learning workflows without backend wiring.</h1>
          <div className="mt-8 grid gap-3 text-sm text-slate-300">
            {["Mock role switching", "Course progress UI", "Teacher operations dashboard"].map((item) => (
              <p key={item} className="flex items-center gap-3"><CheckCircle2 className="size-4 text-emerald-300" />{item}</p>
            ))}
          </div>
        </div>
        <p className="text-sm text-slate-400">Frontend skeleton only. No authentication provider is connected.</p>
      </section>
      <section className="flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl">{copy[0]}</CardTitle>
            <p className="text-sm text-slate-500">{copy[1]}</p>
          </CardHeader>
          <CardContent className="grid gap-4">
            {mode === "signup" ? <Input placeholder="Full name" /> : null}
            <Input placeholder="Email address" />
            {mode !== "forgot" ? <Input placeholder="Password" type="password" /> : null}
            <Button asChild><Link href="/student">{copy[2]} <ArrowRight className="size-4" /></Link></Button>
            <div className="flex justify-between text-sm text-slate-500">
              <Link href="/login">Login</Link>
              <Link href="/signup">Signup</Link>
              <Link href="/forgot-password">Forgot?</Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
