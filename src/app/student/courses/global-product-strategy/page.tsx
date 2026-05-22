import { CheckCircle2, Download, FileText, Lock, Play, Timer, Upload } from "lucide-react";
import { DashboardShell } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { courses } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const course = courses[0];

export default function CourseDetailPage() {
  return (
    <DashboardShell role="Student" nav={studentNav}>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"><div><h1 className="text-3xl font-semibold">{course.title}</h1><p className="text-slate-500">{course.description}</p></div><Badge>{course.progress}% complete</Badge></div>
      <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
        <Card className="border-0 shadow-sm"><CardHeader><CardTitle>Modules</CardTitle></CardHeader><CardContent className="grid gap-4">{course.modules.map((module) => <div key={module.title} className="rounded-xl border p-3"><div className="flex justify-between text-sm font-medium"><span>{module.title}</span><span>{module.progress}%</span></div><Progress value={module.progress} className="my-3 h-2" />{module.lessons.map((lesson) => <div key={lesson.title} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-600"><LessonIcon type={lesson.type} />{lesson.title}<span className="ml-auto">{lesson.locked ? <Lock className="size-4" /> : lesson.completed ? <CheckCircle2 className="size-4 text-emerald-500" /> : null}</span></div>)}</div>)}</CardContent></Card>
        <div className="grid gap-6">
          <Card className="border-0 bg-slate-950 text-white shadow-sm"><CardContent className="grid min-h-[360px] place-items-center text-center"><div><div className="mx-auto flex size-20 items-center justify-center rounded-full bg-white/10"><Play className="size-9" /></div><h2 className="mt-5 text-2xl font-semibold">Pricing teardown</h2><p className="mt-2 text-slate-300">Video player placeholder for the selected lesson.</p></div></CardContent></Card>
          <div className="grid gap-4 md:grid-cols-3"><Button><CheckCircle2 className="size-4" /> Mark complete</Button><Button variant="outline"><Download className="size-4" /> Download notes</Button><Button variant="outline"><Upload className="size-4" /> Submit task</Button></div>
          <Card className="border-0 shadow-sm"><CardHeader><CardTitle>Drip content</CardTitle></CardHeader><CardContent className="grid gap-3">{course.modules[2].lessons.map((lesson) => <div key={lesson.title} className="flex items-center justify-between rounded-xl bg-slate-50 p-4"><span>{lesson.title}</span><Badge variant="outline"><Timer className="size-3" /> {lesson.dripDate ?? "Locked"}</Badge></div>)}</CardContent></Card>
        </div>
      </div>
    </DashboardShell>
  );
}

function LessonIcon({ type }: { type: string }) {
  if (type === "video") return <Play className="size-4" />;
  if (type === "pdf") return <FileText className="size-4" />;
  return <Upload className="size-4" />;
}
