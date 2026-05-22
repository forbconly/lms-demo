import { Upload } from "lucide-react";
import { DashboardShell } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { assignments } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AssignmentsPage() {
  return <DashboardShell role="Student" nav={studentNav}><h1 className="mb-6 text-3xl font-semibold">Assignments</h1><div className="grid gap-4">{assignments.map((item) => <Card key={item.title} className="border-0 shadow-sm"><CardContent className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center"><div><p className="font-medium">{item.title}</p><p className="text-sm text-slate-500">{item.course} · Due {item.due}</p><div className="mt-3 rounded-xl border border-dashed bg-slate-50 p-4 text-sm text-slate-500"><Upload className="mb-2 size-5" /> Drag a file here or browse. Mock upload only.</div></div><div className="grid gap-2"><Badge variant={item.status === "Late" ? "destructive" : "secondary"}>{item.status}</Badge><Button variant="outline">Submit</Button></div></CardContent></Card>)}</div></DashboardShell>;
}
