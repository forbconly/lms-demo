import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  FileText,
  GraduationCap,
  Home,
  Megaphone,
  MessageSquare,
  Settings2,
  UsersRound,
} from "lucide-react";

export const studentNav = [
  { label: "Dashboard", href: "/student", icon: Home },
  { label: "My Courses", href: "/student/courses", icon: BookOpen },
  { label: "Assignments", href: "/student/assignments", icon: ClipboardList },
  { label: "Attendance", href: "/student/attendance", icon: CalendarCheck },
  { label: "Announcements", href: "/student/announcements", icon: Bell },
  { label: "Discussion Forum", href: "/student/discussion", icon: MessageSquare },
  { label: "Messages", href: "/student/messages", icon: MessageSquare },
  { label: "Profile", href: "/student/profile", icon: GraduationCap },
];

export const adminNav = [
  { label: "Dashboard", href: "/admin", icon: Home },
  { label: "Courses", href: "/admin/courses", icon: BookOpen },
  { label: "Students", href: "/admin/students", icon: UsersRound },
  { label: "Assignments", href: "/admin/assignments", icon: ClipboardList },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
  { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
  { label: "Messages", href: "/admin/messages", icon: FileText },
  { label: "Settings", href: "/admin", icon: Settings2 },
];
