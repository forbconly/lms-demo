import { CourseCard, Footer, PublicNav, SectionTitle } from "@/components/lms/primitives";
import { courses } from "@/data/mock";

export default function CoursesPage() {
  return (
    <div className="bg-white">
      <PublicNav />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Course catalog" title="Premium courses for global students" text="Browse mocked course cards with thumbnails, progress previews, duration, lessons, and enrollment CTAs." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{courses.map((course) => <CourseCard key={course.slug} course={course} />)}</div>
      </main>
      <Footer />
    </div>
  );
}
