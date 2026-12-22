import Clause from "@/app/component/Clause";
import LinkButton from "@/app/component/LinkButton";
import ManageLinks from "@/app/component/ManageLinks";
import Navigation from "@/app/component/Navigation";
import { getCurrentAgent } from "@/lib/session";
import { getRelationshipsByAgent } from "@/sanity/queries";

export default async function ManageRelationships({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const agent = await getCurrentAgent();
  const relationships = agent ? await getRelationshipsByAgent(agent.ids) : [];

  return (
    <>
      <Navigation title="Relationship" space={space} />
      <main className="allrelationship">
        <h1>Update relationships in the network</h1>
        <p>Please note that you can only update the relationships you created</p>
        <LinkButton href={`/${space}/relationship`}>
          Back to All Relationships
        </LinkButton>
        <div className="allrelationship">
          {relationships.map(({ id, name }) => (
            <div className="clauses_scroller update" key={id}>
              <Clause name={name} />
              <ManageLinks
                updateHref={`/${space}/relationship/update/${id}`}
                removeHref={`/${space}/relationship/remove/${id}`}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
