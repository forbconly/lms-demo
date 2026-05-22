import { AlertTriangle, CalendarCheck } from "lucide-react";
import { DashboardShell, MetricCard } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { attendance } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AttendancePage() {
  return <DashboardShell role="Student" nav={studentNav}><h1 className="mb-6 text-3xl font-semibold">Attendance</h1><div className="grid gap-4 md:grid-cols-[0.7fr_1.3fr]"><div className="grid gap-4"><MetricCard label="Attendance percentage" value="91%" icon={CalendarCheck} /><Card className="border-amber-200 bg-amber-50 shadow-sm"><CardContent className="flex gap-3 text-amber-900"><AlertTriangle className="size-5" /><p className="text-sm">Keep attendance above 85% to unlock the certificate track.</p></CardContent></Card></div><Card className="border-0 shadow-sm"><CardContent><Table><TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Class</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>{attendance.map((row) => <TableRow key={row.date}><TableCell>{row.date}</TableCell><TableCell>{row.className}</TableCell><TableCell><Badge variant={row.status === "Present" ? "secondary" : "destructive"}>{row.status}</Badge></TableCell></TableRow>)}</TableBody></Table></CardContent></Card></div></DashboardShell>;
}
