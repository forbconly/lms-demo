import { DashboardShell } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { students } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function AdminAttendancePage() {
  return <DashboardShell role="Admin" nav={adminNav}><h1 className="mb-6 text-3xl font-semibold">Attendance overview</h1><Card className="border-0 shadow-sm"><CardContent className="grid gap-4">{students.map((student) => <div key={student.email} className="rounded-xl border p-4"><div className="mb-3 flex items-center justify-between"><span className="font-medium">{student.name}</span><Badge variant={student.attendance < 75 ? "destructive" : "secondary"}>{student.attendance}%</Badge></div><Progress value={student.attendance} className="h-2" /></div>)}</CardContent></Card></DashboardShell>;
}
