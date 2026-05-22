import { DashboardShell } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { conversations } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminMessagesPage() {
  return <DashboardShell role="Admin" nav={adminNav}><h1 className="mb-6 text-3xl font-semibold">Messages</h1><div className="grid gap-4">{conversations.map((chat) => <Card key={chat.person} className="border-0 shadow-sm"><CardContent><p className="font-semibold">{chat.person}</p><p className="text-sm text-slate-500">{chat.role}</p><p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm">{chat.messages.at(-1)?.text}</p></CardContent></Card>)}</div></DashboardShell>;
}
