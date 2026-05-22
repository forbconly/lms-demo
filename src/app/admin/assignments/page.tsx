import { ClipboardCheck } from "lucide-react";
import { DashboardShell } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { assignments } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminAssignmentsPage() {
  return <DashboardShell role="Admin" nav={adminNav}><h1 className="mb-6 text-3xl font-semibold">Assignments</h1><div className="grid gap-4">{assignments.map((item) => <Card key={item.title} className="border-0 shadow-sm"><CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="flex items-center gap-2 font-medium"><ClipboardCheck className="size-4" />{item.title}</p><p className="text-sm text-slate-500">{item.course} · Due {item.due}</p></div><div className="flex gap-2"><Badge variant="secondary">{item.status}</Badge><Button variant="outline">Grade</Button></div></CardContent></Card>)}</div></DashboardShell>;
}
