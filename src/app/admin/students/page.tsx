import { DashboardShell } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { students } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminStudentsPage() {
  return <DashboardShell role="Admin" nav={adminNav}><h1 className="mb-6 text-3xl font-semibold">Students</h1><Card className="border-0 shadow-sm"><CardContent><Table><TableHeader><TableRow>{["Name","Email","Batch","Progress","Attendance","Courses","Status","Actions"].map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader><TableBody>{students.map((student) => <TableRow key={student.email}><TableCell>{student.name}</TableCell><TableCell>{student.email}</TableCell><TableCell>{student.batch}</TableCell><TableCell className="min-w-32"><Progress value={student.progress} className="h-2" /></TableCell><TableCell>{student.attendance}%</TableCell><TableCell>{student.courseCount}</TableCell><TableCell><Badge variant={student.status === "At Risk" ? "destructive" : "secondary"}>{student.status}</Badge></TableCell><TableCell><Button size="sm" variant="outline">View</Button></TableCell></TableRow>)}</TableBody></Table></CardContent></Card></DashboardShell>;
}
