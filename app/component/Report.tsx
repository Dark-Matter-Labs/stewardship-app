import { faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { squareThumbnail } from "@/lib/images";
import type { ReportSummary } from "@/types";
import Avatar from "./Avatar";
import Icon from "./Icon";

export default function Report({
  report,
  showReporter = true,
}: {
  report: ReportSummary;
  showReporter?: boolean;
}) {
  const evidence = squareThumbnail(report.image, 220);

  return (
    <div className="report">
      <div
        className="evidence"
        style={{
          backgroundImage: evidence ? `url('${evidence}')` : undefined,
          backgroundSize: "cover",
        }}
      >
        {showReporter && (
          <Avatar
            size={40}
            className="agent_img"
            alt={report.reporter?.name ?? ""}
            src={report.reporter?.image}
          />
        )}
      </div>
      <div className="report_caption">
        <div>{report.name}</div>
        <div>
          <Icon icon={faThumbsUp} /> {report.endorserCount}
        </div>
      </div>
    </div>
  );
}
