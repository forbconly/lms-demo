import { Send } from "lucide-react";
import { DashboardShell } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { conversations } from "@/data/mock";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MessagesPage() {
  const active = conversations[0];
  return <DashboardShell role="Student" nav={studentNav}><h1 className="mb-6 text-3xl font-semibold">Messages</h1><div className="grid min-h-[620px] gap-4 lg:grid-cols-[320px_1fr]"><Card className="border-0 shadow-sm"><CardContent className="grid gap-2">{conversations.map((chat) => <div key={chat.person} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"><Avatar><AvatarFallback>{chat.person.slice(0, 1)}</AvatarFallback></Avatar><div><p className="font-medium">{chat.person}</p><p className="text-sm text-slate-500">{chat.role}</p></div></div>)}</CardContent></Card><Card className="border-0 shadow-sm"><CardContent className="flex h-full flex-col"><div className="border-b pb-4"><p className="font-semibold">{active.person}</p><p className="text-sm text-slate-500">{active.role}</p></div><div className="flex-1 space-y-3 py-5">{active.messages.map((message) => <div key={message.text} className={`max-w-[80%] rounded-2xl p-3 text-sm ${message.from === "me" ? "ml-auto bg-slate-950 text-white" : "bg-slate-100"}`}><p>{message.text}</p><span className="mt-1 block text-xs opacity-70">{message.time}</span></div>)}</div><div className="flex gap-2"><Input placeholder="Write a message..." /><Button size="icon"><Send className="size-4" /></Button></div></CardContent></Card></div></DashboardShell>;
}
