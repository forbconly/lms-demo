import { Mail, MapPin, Send } from "lucide-react";
import { Footer, PublicNav, SectionTitle } from "@/components/lms/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PublicNav />
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Contact" title="Start a global learning cohort" text="A visual-only contact page with no API submission." />
        <div className="mt-10 grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <Card className="border-0 bg-slate-950 text-white shadow-sm"><CardContent className="space-y-5"><p className="text-lg font-semibold">MentorLuxe Studio</p><p className="flex gap-3 text-sm text-slate-300"><Mail className="size-4" /> hello@mentorluxe.demo</p><p className="flex gap-3 text-sm text-slate-300"><MapPin className="size-4" /> Teaching worldwide from India</p></CardContent></Card>
          <Card className="border-0 shadow-sm"><CardContent className="grid gap-3"><Input placeholder="Name" /><Input placeholder="Email" /><Textarea placeholder="Tell us about your course" /><Button><Send className="size-4" /> Send message</Button></CardContent></Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
