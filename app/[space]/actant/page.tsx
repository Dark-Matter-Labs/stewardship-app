import Actants from "@/app/component/Actants";
import LinkButton from "@/app/component/LinkButton";
import Navigation from "@/app/component/Navigation";
import { getSpaceOr404 } from "@/lib/space";
import { getActants } from "@/sanity/queries";

export default async function AllActants({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const actants = await getActants((await getSpaceOr404(space)).id);

  return (
    <>
      <Navigation title="Actant" space={space} />
      <main className="allactant">
        <h1>All Actants</h1>
        <p>These are all the actants in the network.</p>
        <div className="actants_scroller update">
          <Actants actants={actants} space={space} />
        </div>
        <LinkButton href={`/${space}/actant/update`}>
          Update or Remove an Actant
        </LinkButton>
      </main>
    </>
  );
}
