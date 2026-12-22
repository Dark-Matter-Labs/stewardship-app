import Actant from "@/app/component/Actant";
import LinkButton from "@/app/component/LinkButton";
import ManageLinks from "@/app/component/ManageLinks";
import Navigation from "@/app/component/Navigation";
import { getCurrentAgent } from "@/lib/session";
import { getActantsByAgent } from "@/sanity/queries";

export default async function ManageActants({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const agent = await getCurrentAgent();
  const actants = agent ? await getActantsByAgent(agent.ids) : [];

  return (
    <>
      <Navigation title="Actant" space={space} />
      <main className="allactant">
        <h1>Update Actants in the network</h1>
        <p>Please note that you can only update the actants you care for</p>
        <LinkButton href={`/${space}/actant`}>Back to All Actants</LinkButton>
        <div className="allactant">
          {actants.map(({ id, name, image }) => (
            <div className="actants_scroller update" key={id}>
              <Actant name={name} image={image} />
              <ManageLinks
                updateHref={`/${space}/actant/update/${id}`}
                removeHref={`/${space}/actant/remove/${id}`}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
