import { BarChart3, BookOpen, ClipboardList, TrendingUp, UsersRound } from "lucide-react";
import { DashboardShell, MetricCard } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { assignments, courses, students } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function AdminDashboard() {
  return <DashboardShell role="Admin" nav={adminNav}><div className="mb-6"><h1 className="text-3xl font-semibold">Admin dashboard</h1><p className="text-slate-500">Teacher overview for students, courses, grading, and attendance.</p></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"><MetricCard label="Total students" value="2,840" icon={UsersRound} /><MetricCard label="Active courses" value={String(courses.length)} icon={BookOpen} /><MetricCard label="Pending grading" value={String(assignments.length)} icon={ClipboardList} /><MetricCard label="Average completion" value="72%" icon={TrendingUp} /></div><div className="mt-6 grid gap-6 xl:grid-cols-2"><Card className="border-0 shadow-sm"><CardHeader><CardTitle>Attendance overview</CardTitle></CardHeader><CardContent className="space-y-4">{students.map((student) => <div key={student.email}><div className="mb-2 flex justify-between text-sm"><span>{student.name}</span><span>{student.attendance}%</span></div><Progress value={student.attendance} className="h-2" /></div>)}</CardContent></Card><Card className="border-0 shadow-sm"><CardHeader><CardTitle>Completion pulse</CardTitle></CardHeader><CardContent className="grid gap-3">{courses.map((course) => <div key={course.slug} className="rounded-xl bg-slate-50 p-4"><div className="flex items-center justify-between"><span>{course.title}</span><BarChart3 className="size-4" /></div><Progress value={course.progress} className="mt-3 h-2" /></div>)}</CardContent></Card></div></DashboardShell>;
}
