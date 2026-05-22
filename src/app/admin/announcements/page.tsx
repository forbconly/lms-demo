import { Plus } from "lucide-react";
import { DashboardShell } from "@/components/lms/primitives";
import { adminNav } from "@/components/lms/dashboard-data";
import { announcements } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AdminAnnouncementsPage() {
  return <DashboardShell role="Admin" nav={adminNav}><div className="mb-6 flex items-center justify-between"><h1 className="text-3xl font-semibold">Announcements</h1><Button><Plus className="size-4" /> Publish</Button></div><Card className="mb-6 border-0 shadow-sm"><CardContent className="grid gap-3"><Input placeholder="Announcement title" /><Textarea placeholder="Write an update for students..." /></CardContent></Card><div className="grid gap-4">{announcements.map((item) => <Card key={item.title} className="border-0 shadow-sm"><CardContent><p className="font-semibold">{item.title}</p><p className="text-sm text-slate-500">{item.date}</p><p className="mt-3 text-slate-600">{item.description}</p></CardContent></Card>)}</div></DashboardShell>;
}
