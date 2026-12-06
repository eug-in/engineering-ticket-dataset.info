import fs from "node:fs";
import path from "node:path";

export type Ticket = {
  ticket_id: string;
  title: string;
  priority: string;
  severity: string;
  status: string;
  team: string;
  assignee: string;
  reporter: string;
  environment: string;
  affected_service: string;
  labels: string[];
  sla_hours: number;
  customer_impact: string;
  created_at: string;
  updated_at: string;
  resolved_at: string;
  reproduction_steps: string;
  bug_category: string;
  root_cause: string;
  resolution: string;
  resolution_time_minutes: number;
};

export function getTickets(): Ticket[] {
  const file = path.join(process.cwd(), "public", "dataset", "tickets.json");
  return JSON.parse(fs.readFileSync(file, "utf8")) as Ticket[];
}
