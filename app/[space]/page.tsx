import Actants from "@/app/component/Actants";
import Clauses from "@/app/component/Clauses";
import LinkButton from "@/app/component/LinkButton";
import Navigation from "@/app/component/Navigation";
import Reports from "@/app/component/Reports";
import StewardshipGraph from "@/app/component/StewardshipGraph";
import { buildGraph } from "@/lib/graph";
import { getCurrentAgent, getSession } from "@/lib/session";
import { getSpaceOr404 } from "@/lib/space";
import {
  getActants,
  getAgents,
  getRelationships,
  getReports,
} from "@/sanity/queries";

export default async function SpaceHome({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const { id, name } = await getSpaceOr404(space);
  const [session, agent, reports, actants, relationships, agents] =
    await Promise.all([
      getSession(),
      getCurrentAgent(),
      getReports(id),
      getActants(id),
      getRelationships(id),
      getAgents(id),
    ]);

  return (
    <>
      <Navigation
        left="Profile"
        title={`${name} Living Stewardship Agreement`}
        space={space}
      />
      <div className="theme_header graph-network">
        <StewardshipGraph
          graph={buildGraph(relationships, actants, agents)}
          space={space}
        />
      </div>
      <main className="feed">
        <div className="greeting">
          {session && <p>Hello {agent?.name ?? session.user?.name}! </p>}
          <p>
            This living stewardship agreement represents the relationships that
            create the conditions to thrive for all.
          </p>
          <p>Here’s what has been happening today:</p>
        </div>

        <section>
          <h1>Feedback</h1>
          <p>
            Feedback captures how relationships in this ecosystem are being
            practiced. Here are the most recent ones:
          </p>
          <div className="reports_scroller">
            <Reports reports={reports} space={space} />
          </div>
          <LinkButton href={`/${space}/report`} variant="secondary">
            See All Feedback
          </LinkButton>
          <LinkButton href={`/${space}/report/new`} prefetch={false}>
            Provide Feedback
          </LinkButton>
        </section>

        <h1>Here is what makes up this living stewardship agreement:</h1>
        <section>
          <h1>Actants</h1>
          <p>
            These are humans and more-than-humans who play a role in this
            ecosystem.
          </p>
          <div className="actants_scroller update">
            <Actants actants={actants} space={space} />
          </div>
          <LinkButton href={`/${space}/actant`} variant="secondary">
            See All Actants
          </LinkButton>
          <LinkButton href={`/${space}/actant/new`} prefetch={false}>
            Recognise a New Actant
          </LinkButton>
        </section>
        <section>
          <h1>Relationships</h1>
          <p>
            These are promises made between actants to provide each other with
            conditions to thrive.
          </p>
          <div className="clauses_scroller">
            <Clauses relationships={relationships} space={space} />
          </div>
          <LinkButton href={`/${space}/relationship`} variant="secondary">
            See All Relationships
          </LinkButton>
          <LinkButton href={`/${space}/relationship/new`} prefetch={false}>
            Recognise a New Relationship
          </LinkButton>
        </section>
      </main>
    </>
  );
}
