import LinkButton from "@/app/component/LinkButton";
import Navigation from "@/app/component/Navigation";
import Reports from "@/app/component/Reports";
import { getSpaceOr404 } from "@/lib/space";
import { getReports } from "@/sanity/queries";

export default async function AllReports({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const reports = await getReports((await getSpaceOr404(space)).id);

  return (
    <>
      <Navigation title="Feedback" space={space} />
      <main className="relationship">
        <h1>All Feedback</h1>
        <div className="reports_wall">
          <Reports reports={reports} space={space} className="in_all_report" />
        </div>
        <LinkButton href={`/${space}/report/update`}>
          Update or Remove feedback
        </LinkButton>
      </main>
    </>
  );
}
