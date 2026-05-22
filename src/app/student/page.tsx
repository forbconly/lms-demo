import { Bell, CalendarCheck, Clock, ClipboardList, TrendingUp } from "lucide-react";
import { DashboardShell, MetricCard } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { announcements, assignments, courses } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function StudentDashboard() {
  return (
    <DashboardShell role="Student" nav={studentNav}>
      <div className="mb-6"><h1 className="text-3xl font-semibold">Student dashboard</h1><p className="text-slate-500">Your course health, class schedule, and recent updates.</p></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Overall completion" value="68%" icon={TrendingUp} />
        <MetricCard label="Attendance" value="91%" icon={CalendarCheck} />
        <MetricCard label="Pending assignments" value="2" icon={ClipboardList} />
        <MetricCard label="Upcoming classes" value="4" icon={Clock} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <Card className="border-0 shadow-sm"><CardHeader><CardTitle>Continue learning</CardTitle></CardHeader><CardContent className="grid gap-4">{courses.slice(0, 3).map((course) => <div key={course.slug} className="rounded-xl border p-4"><div className="flex justify-between gap-3"><div><p className="font-medium">{course.title}</p><p className="text-sm text-slate-500">{course.lastAccessed}</p></div><Badge>{course.progress}%</Badge></div><Progress value={course.progress} className="mt-4 h-2" /></div>)}</CardContent></Card>
        <Card className="border-0 shadow-sm"><CardHeader><CardTitle>Recent announcements</CardTitle></CardHeader><CardContent className="grid gap-3">{announcements.map((item) => <div key={item.title} className="rounded-xl bg-slate-50 p-3"><p className="flex items-center gap-2 font-medium"><Bell className="size-4" />{item.title}</p><p className="mt-1 text-sm text-slate-500">{item.date}</p></div>)}<div className="rounded-xl border border-dashed p-3 text-sm text-slate-500">{assignments[0].title} is due {assignments[0].due}</div></CardContent></Card>
      </div>
    </DashboardShell>
  );
}
