import LinkButton from "@/app/component/LinkButton";
import ManageLinks from "@/app/component/ManageLinks";
import Navigation from "@/app/component/Navigation";
import Report from "@/app/component/Report";
import { getCurrentAgent } from "@/lib/session";
import { getSpaceOr404 } from "@/lib/space";
import { getReportsByAgent } from "@/sanity/queries";

export default async function ManageReports({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const [{ id: spaceId }, agent] = await Promise.all([
    getSpaceOr404(space),
    getCurrentAgent(),
  ]);
  const reports = agent ? await getReportsByAgent(spaceId, agent.ids) : [];

  return (
    <>
      <Navigation left="Home" title="Feedback" space={space} />
      <main className="allactant">
        <h1>Update feedback in the network</h1>
        <p>Please note that you can only update the feedback you gave</p>
        <LinkButton href={`/${space}/report`}>Back to All Feedback</LinkButton>
        <div className="allactant">
          {reports.map((report) => (
            <div className="actants_scroller update" key={report.id}>
              <Report report={report} showReporter={false} />
              <ManageLinks removeHref={`/${space}/report/remove/${report.id}`} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
