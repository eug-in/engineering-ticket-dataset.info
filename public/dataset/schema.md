# Engineering Ticket Dataset — Sample Schema

The sample CSV and JSON files contain 20 synthetic records (ENG-001 through ENG-020). These are examples, not the complete 500-ticket collection. All timestamps are UTC ISO 8601 strings. No real customer or incident data is included.

| Field | Type | Description |
|---|---|---|
| `ticket_id` | string | Unique ticket identifier. |
| `title` | string | Short incident summary. |
| `priority` | enum | Urgency: Urgent, High, Medium, or Low. |
| `severity` | enum | Impact level: Critical, Major, Moderate, or Minor. |
| `status` | string | Ticket workflow state. |
| `team` | string | Responsible engineering team. |
| `assignee` | string | Synthetic ticket owner. |
| `reporter` | string | Synthetic reporter. |
| `environment` | string | Environment where the issue occurred. |
| `affected_service` | string | Affected service or component. |
| `labels` | string | Comma-separated labels. |
| `sla_hours` | number | Target service-level window, in hours. |
| `customer_impact` | string | User or operational impact summary. |
| `created_at` | ISO 8601 | Creation time in UTC. |
| `updated_at` | ISO 8601 | Last update time in UTC. |
| `resolved_at` | ISO 8601 | Resolution time in UTC; empty if unresolved. |
| `reproduction_steps` | string | Steps or conditions to reproduce the issue. |
| `bug_category` | string | Primary defect category. |
| `root_cause` | string | Concise synthetic cause analysis. |
| `resolution` | string | Remediation or mitigation taken. |
| `resolution_time_minutes` | number | Elapsed resolution time in minutes. |

## Usage notes

- Records are fully synthetic and intended for demos, research, prototyping, and analytics experiments.
- Priority, severity, category, and timing values are illustrative; do not treat them as operational guidance or real-world performance benchmarks.
- CSV text values are quoted where needed. JSON values use explicit field names and numeric values for SLA and elapsed minutes.
