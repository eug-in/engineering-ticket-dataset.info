import TicketTable from "@/components/TicketTable";
export const metadata = { title: "Sample tickets" };
export default function Sample() { return <div className="container page-wrap"><div className="page-heading"><span className="eyebrow">SAMPLE DATA · ENG-001—ENG-020</span><h1>Explore the <span>records.</span></h1><p>Search and sort 20 realistic synthetic incident tickets. Open a file from Downloads to inspect every field.</p></div><TicketTable /></div> }
