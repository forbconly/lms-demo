import { MessageSquare, Plus } from "lucide-react";
import { DashboardShell } from "@/components/lms/primitives";
import { studentNav } from "@/components/lms/dashboard-data";
import { discussions } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DiscussionPage() {
  return <DashboardShell role="Student" nav={studentNav}><div className="mb-6 flex items-center justify-between"><h1 className="text-3xl font-semibold">Discussion forum</h1><Button><Plus className="size-4" /> New thread</Button></div><Card className="mb-5 border-0 shadow-sm"><CardContent><Input placeholder="Ask a question or start a discussion..." /></CardContent></Card><div className="grid gap-4">{discussions.map((thread) => <Card key={thread.title} className="border-0 shadow-sm"><CardContent className="flex items-center gap-4"><span className="flex size-11 items-center justify-center rounded-xl bg-slate-100"><MessageSquare className="size-5" /></span><div className="min-w-0 flex-1"><p className="font-medium">{thread.title}</p><p className="text-sm text-slate-500">By {thread.author} · {thread.updated}</p></div><Badge variant="outline">{thread.category}</Badge><Badge>{thread.replies} replies</Badge></CardContent></Card>)}</div></DashboardShell>;
}
