import { Award, Clock, Globe2 } from "lucide-react";
import { Footer, PublicNav, SectionTitle } from "@/components/lms/primitives";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PublicNav />
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="About" title="A teacher-first LMS for serious online learning" text="This frontend demo imagines a global educator managing polished course delivery without any backend dependencies." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[[Globe2, "Global cohorts"], [Clock, "Drip lessons"], [Award, "Outcome tracking"]].map(([Icon, title]) => (
            <Card key={title as string} className="border-0 shadow-sm"><CardContent><Icon className="size-7" /><h3 className="mt-4 font-semibold">{title as string}</h3><p className="mt-2 text-sm text-slate-600">Reusable UI patterns for a realistic LMS prototype with clean responsive layouts.</p></CardContent></Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
