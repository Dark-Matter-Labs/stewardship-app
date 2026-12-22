import { redirect } from "next/navigation";
import Actants from "@/app/component/Actants";
import Avatar from "@/app/component/Avatar";
import Clauses from "@/app/component/Clauses";
import Navigation from "@/app/component/Navigation";
import Reports from "@/app/component/Reports";
import Tabs from "@/app/component/Tabs";
import { getCurrentAgent, getSession } from "@/lib/session";
import { getSpaceOr404 } from "@/lib/space";
import {
  getActantsByAgent,
  getRelationshipsByAgent,
  getReportsByAgent,
} from "@/sanity/queries";

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const session = await getSession();
  if (!session) redirect(`/login?callbackUrl=/${space}/profile`);

  const [{ id: spaceId }, agent] = await Promise.all([
    getSpaceOr404(space),
    getCurrentAgent(),
  ]);
  const agentIds = agent?.ids ?? [];
  const [actants, relationships, reports] = await Promise.all([
    getActantsByAgent(agentIds),
    getRelationshipsByAgent(agentIds),
    getReportsByAgent(spaceId, agentIds),
  ]);

  // Google serves a 96px avatar unless the size suffix is dropped.
  const image = agent?.image || session.user?.image?.replace("=s96-c", "");

  return (
    <>
      <Navigation title="Profile" left="Home" space={space} />
      <div className="theme_header"></div>
      <main className="profile">
        <section className="name">
          <Avatar
            className="profile_img"
            src={image}
            size={300}
            alt="profile image"
          />
          <h1>{capitalize(agent?.name ?? session.user?.name ?? "")}</h1>
          <h3>{agent?.motto}</h3>
        </section>
        <section className="profile_content">
          <Tabs
            tabs={[
              {
                label: "Actants",
                content: (
                  <>
                    <p>Thank you for caring for these actants</p>
                    <div className="actants_grid">
                      <Actants
                        actants={actants}
                        space={space}
                        agentImage={agent?.image}
                      />
                    </div>
                  </>
                ),
              },
              {
                label: "Relationship",
                content: (
                  <>
                    <p>Thank you for your stewardship</p>
                    <div className="actants_grid">
                      <Clauses relationships={relationships} space={space} />
                    </div>
                  </>
                ),
              },
              {
                label: "Reports",
                content: (
                  <>
                    <p>Thank you for making these reports.</p>
                    <div className="reports_grid">
                      <Reports reports={reports} space={space} />
                    </div>
                  </>
                ),
              },
            ]}
          />
        </section>
      </main>
    </>
  );
}
