import Link from "next/link";
import type { ReportSummary } from "@/types";
import Report from "./Report";

export default function Reports({
  reports,
  space,
  className = "",
}: {
  reports: ReportSummary[];
  space: string;
  className?: string;
}) {
  return reports.map((report) => (
    <Link
      key={report.id}
      href={`/${space}/report/display/${report.id}`}
      className={`card ${className}`}
    >
      <Report report={report} />
    </Link>
  ));
}
