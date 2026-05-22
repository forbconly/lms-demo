import { Eye, FilePlus2, Plus, Upload } from "lucide-react";
import { DashboardShell, CourseCard } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { courses } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AdminCoursesPage() {
  return <DashboardShell role="Admin" nav={adminNav}><div className="mb-6 flex items-center justify-between"><h1 className="text-3xl font-semibold">Course management</h1><Button><Plus className="size-4" /> New course</Button></div><div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]"><Card className="border-0 shadow-sm"><CardHeader><CardTitle>Create course</CardTitle></CardHeader><CardContent className="grid gap-3"><Input placeholder="Course title" /><Textarea placeholder="Course description" /><Input placeholder="Duration" /><Input placeholder="Instructor" /><div className="rounded-xl border border-dashed bg-slate-50 p-4 text-sm text-slate-500"><Upload className="mb-2 size-5" /> Upload thumbnail, videos, PDFs, assignments, or quiz files. Mock UI only.</div><div className="grid gap-2 md:grid-cols-3"><Button variant="outline"><FilePlus2 className="size-4" /> Add module</Button><Button variant="outline">Add lesson</Button><Button><Eye className="size-4" /> Preview</Button></div></CardContent></Card><div className="grid gap-6 md:grid-cols-2">{courses.slice(0, 2).map((course) => <CourseCard key={course.slug} course={course} compact />)}</div></div><Card className="mt-6 border-0 shadow-sm"><CardHeader><CardTitle>Assignment and quiz builder</CardTitle></CardHeader><CardContent className="grid gap-3 md:grid-cols-2"><Input placeholder="Assignment title" /><Input placeholder="Due date" /><Textarea placeholder="Instructions" /><Textarea placeholder="Quiz questions" /></CardContent></Card></DashboardShell>;
}
