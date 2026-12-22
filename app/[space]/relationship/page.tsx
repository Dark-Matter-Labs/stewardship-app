import Clauses from "@/app/component/Clauses";
import LinkButton from "@/app/component/LinkButton";
import Navigation from "@/app/component/Navigation";
import { getSpaceOr404 } from "@/lib/space";
import { getRelationships } from "@/sanity/queries";

export default async function AllRelationships({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const relationships = await getRelationships((await getSpaceOr404(space)).id);

  return (
    <>
      <Navigation title="Relationship" space={space} />
      <main className="relationship">
        <h1>All Relationships</h1>
        <div className="clauses_wall">
          <Clauses
            relationships={relationships}
            space={space}
            className="clauses_wall_item"
          />
        </div>
        <LinkButton href={`/${space}/relationship/update`}>
          Update or Remove a relationship
        </LinkButton>
      </main>
    </>
  );
}
