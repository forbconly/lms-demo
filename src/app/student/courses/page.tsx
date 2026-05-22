import { DashboardShell, CourseCard } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { courses } from "@/data/mock";

export default function MyCoursesPage() {
  return (
    <DashboardShell role="Student" nav={studentNav}>
      <div className="mb-6"><h1 className="text-3xl font-semibold">My courses</h1><p className="text-slate-500">Enrolled courses with progress and last accessed lessons.</p></div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{courses.map((course) => <CourseCard key={course.slug} course={course} compact />)}</div>
    </DashboardShell>
  );
}
