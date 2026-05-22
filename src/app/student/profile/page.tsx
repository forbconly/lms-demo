import { BookOpen, CalendarCheck, TrendingUp } from "lucide-react";
import { DashboardShell, MetricCard } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { courses } from "@/data/mock";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function ProfilePage() {
  return <DashboardShell role="Student" nav={studentNav}><h1 className="mb-6 text-3xl font-semibold">Profile</h1><Card className="mb-6 border-0 shadow-sm"><CardContent className="flex flex-col gap-5 md:flex-row md:items-center"><Avatar className="size-20"><AvatarFallback>AK</AvatarFallback></Avatar><div><p className="text-2xl font-semibold">Anika Kapoor</p><p className="text-slate-500">anika@student.demo · Global Cohort A</p></div></CardContent></Card><div className="grid gap-4 md:grid-cols-3"><MetricCard label="Enrolled courses" value="4" icon={BookOpen} /><MetricCard label="Attendance" value="91%" icon={CalendarCheck} /><MetricCard label="Completion" value="68%" icon={TrendingUp} /></div><Card className="mt-6 border-0 shadow-sm"><CardContent><p className="font-semibold">Personal information</p><div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2"><p>Timezone: Asia/Kolkata</p><p>Learning goal: Product leadership</p><p>Courses: {courses.map((course) => course.title).join(", ")}</p><p>Status: Active learner</p></div></CardContent></Card></DashboardShell>;
}
