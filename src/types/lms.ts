export type Role = "student" | "admin";

export type LessonType = "video" | "pdf" | "assignment" | "quiz";

export type Lesson = {
  title: string;
  type: LessonType;
  duration: string;
  locked?: boolean;
  dripDate?: string;
  completed?: boolean;
};

export type Module = {
  title: string;
  progress: number;
  lessons: Lesson[];
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  lessons: number;
  progress: number;
  color: string;
  level: string;
  lastAccessed: string;
  modules: Module[];
};

export type Student = {
  name: string;
  email: string;
  batch: string;
  progress: number;
  attendance: number;
  courseCount: number;
  status: "Active" | "At Risk" | "Paused";
};

export type Assignment = {
  title: string;
  course: string;
  due: string;
  status: "Pending" | "Submitted" | "Late";
};

export type AttendanceRecord = {
  date: string;
  className: string;
  status: "Present" | "Absent";
};

export type Announcement = {
  title: string;
  date: string;
  description: string;
};

export type Discussion = {
  title: string;
  category: string;
  author: string;
  replies: number;
  updated: string;
};

export type Conversation = {
  person: string;
  role: string;
  unread?: boolean;
  messages: { from: "me" | "them"; text: string; time: string }[];
};
