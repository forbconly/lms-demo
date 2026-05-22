import type {
  Announcement,
  Assignment,
  AttendanceRecord,
  Conversation,
  Course,
  Discussion,
  Student,
} from "@/types/lms";

export const courses: Course[] = [
  {
    slug: "global-product-strategy",
    title: "Global Product Strategy",
    description: "Build positioning, pricing, and launch systems for international SaaS products.",
    instructor: "Dr. Maya Sen",
    duration: "8 weeks",
    lessons: 36,
    progress: 68,
    color: "from-emerald-400 via-teal-500 to-sky-500",
    level: "Advanced",
    lastAccessed: "Module 4: Expansion playbooks",
    modules: [
      {
        title: "Market Foundations",
        progress: 100,
        lessons: [
          { title: "Welcome and outcomes", type: "video", duration: "08m", completed: true },
          { title: "Market sizing notes", type: "pdf", duration: "PDF", completed: true },
          { title: "ICP canvas", type: "assignment", duration: "45m", completed: true },
        ],
      },
      {
        title: "Launch Mechanics",
        progress: 64,
        lessons: [
          { title: "Pricing teardown", type: "video", duration: "22m", completed: true },
          { title: "Launch checklist", type: "pdf", duration: "PDF", completed: false },
          { title: "Positioning quiz", type: "quiz", duration: "10m", completed: false },
        ],
      },
      {
        title: "Scale and Retention",
        progress: 0,
        lessons: [
          { title: "Cohort retention", type: "video", duration: "18m", locked: true, dripDate: "Opens Jun 02" },
          { title: "Expansion memo", type: "assignment", duration: "60m", locked: true },
        ],
      },
    ],
  },
  {
    slug: "ai-for-educators",
    title: "AI for Educators",
    description: "Design AI-assisted lesson plans, feedback loops, and assessment workflows.",
    instructor: "Dr. Maya Sen",
    duration: "6 weeks",
    lessons: 28,
    progress: 42,
    color: "from-indigo-400 via-blue-500 to-cyan-500",
    level: "Intermediate",
    lastAccessed: "Prompt patterns for feedback",
    modules: [],
  },
  {
    slug: "executive-communication",
    title: "Executive Communication",
    description: "Present complex ideas with sharper narratives, data stories, and board-ready clarity.",
    instructor: "Dr. Maya Sen",
    duration: "5 weeks",
    lessons: 22,
    progress: 81,
    color: "from-rose-400 via-orange-400 to-amber-400",
    level: "All levels",
    lastAccessed: "Board memo clinic",
    modules: [],
  },
  {
    slug: "learning-analytics",
    title: "Learning Analytics",
    description: "Use learner data to improve outcomes, support weak students, and measure growth.",
    instructor: "Dr. Maya Sen",
    duration: "7 weeks",
    lessons: 31,
    progress: 24,
    color: "from-violet-400 via-fuchsia-500 to-pink-500",
    level: "Intermediate",
    lastAccessed: "Attendance risk signals",
    modules: [],
  },
];

export const students: Student[] = [
  { name: "Ava Thompson", email: "ava@example.com", batch: "Global A", progress: 92, attendance: 96, courseCount: 3, status: "Active" },
  { name: "Kenji Mori", email: "kenji@example.com", batch: "Global B", progress: 76, attendance: 88, courseCount: 2, status: "Active" },
  { name: "Nora Haddad", email: "nora@example.com", batch: "Global A", progress: 49, attendance: 72, courseCount: 4, status: "At Risk" },
  { name: "Mateo Silva", email: "mateo@example.com", batch: "Weekend", progress: 63, attendance: 81, courseCount: 2, status: "Active" },
  { name: "Isha Rao", email: "isha@example.com", batch: "Weekend", progress: 35, attendance: 68, courseCount: 1, status: "Paused" },
];

export const assignments: Assignment[] = [
  { title: "Market entry memo", course: "Global Product Strategy", due: "May 28", status: "Pending" },
  { title: "AI lesson redesign", course: "AI for Educators", due: "May 31", status: "Submitted" },
  { title: "Board narrative rewrite", course: "Executive Communication", due: "May 18", status: "Late" },
];

export const attendance: AttendanceRecord[] = [
  { date: "May 20", className: "Launch Mechanics", status: "Present" },
  { date: "May 18", className: "AI Feedback Studio", status: "Present" },
  { date: "May 15", className: "Communication Lab", status: "Absent" },
  { date: "May 12", className: "Analytics Review", status: "Present" },
];

export const announcements: Announcement[] = [
  { title: "Live workshop moved by 30 minutes", date: "May 22", description: "The global cohort session will now begin at 7:30 PM IST with the same meeting link." },
  { title: "New PDF notes available", date: "May 20", description: "Launch checklist notes and examples have been added to Module 2." },
  { title: "Assignment rubric updated", date: "May 18", description: "The market entry memo rubric now includes a clearer section for risk assumptions." },
];

export const discussions: Discussion[] = [
  { title: "How do you choose the first expansion market?", category: "Strategy", author: "Ava", replies: 12, updated: "12m ago" },
  { title: "Share your favorite AI feedback prompt", category: "AI", author: "Kenji", replies: 8, updated: "1h ago" },
  { title: "Examples of strong executive openings", category: "Writing", author: "Nora", replies: 5, updated: "3h ago" },
];

export const conversations: Conversation[] = [
  {
    person: "Dr. Maya Sen",
    role: "Instructor",
    unread: true,
    messages: [
      { from: "them", text: "Your memo outline is moving in the right direction.", time: "09:12" },
      { from: "me", text: "Thanks. I will tighten the assumptions section before class.", time: "09:16" },
      { from: "them", text: "Good. Bring one market risk you would defend in discussion.", time: "09:18" },
    ],
  },
  {
    person: "Ava Thompson",
    role: "Peer",
    messages: [
      { from: "them", text: "Want to compare launch checklist drafts?", time: "Yesterday" },
      { from: "me", text: "Yes, send yours after the workshop.", time: "Yesterday" },
    ],
  },
];
