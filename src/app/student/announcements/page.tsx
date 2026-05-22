import { DashboardShell } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { announcements } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";

export default function AnnouncementsPage() {
  return <DashboardShell role="Student" nav={studentNav}><h1 className="mb-6 text-3xl font-semibold">Announcements</h1><div className="grid gap-4">{announcements.map((item) => <Card key={item.title} className="border-0 shadow-sm"><CardContent><p className="font-semibold">{item.title}</p><p className="mt-1 text-sm text-slate-500">{item.date}</p><p className="mt-4 text-slate-600">{item.description}</p></CardContent></Card>)}</div></DashboardShell>;
}
