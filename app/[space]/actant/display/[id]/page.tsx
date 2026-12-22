import { notFound } from "next/navigation";
import Avatar from "@/app/component/Avatar";
import Navigation from "@/app/component/Navigation";
import { getActant } from "@/sanity/queries";
import styles from "./Actant.module.css";

export default async function DisplayActant({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id: actantId } = await params;
  const actant = (await getActant(actantId)) ?? notFound();

  return (
    <>
      <Navigation title="Actant" space={space} />
      <main className="allactant">
        <h1>Display Actant</h1>
        <p>
          An actant is either a human or more-than-human who plays a role in
          this ecosystem.
        </p>
        <div className={styles.block}>
          <strong>Actant: </strong>
          <div>{actant.name}</div>
        </div>

        <div className={styles.block}>
          <strong>Actant Image</strong>
          <Avatar
            className={styles.image}
            size={125}
            alt={`actant image of ${actant.name}`}
            src={actant.image}
          />
        </div>

        {actant.agents.length > 0 && (
          <div className={styles.stewards}>
            <p>This actant is stewarded by these agents:</p>
            {actant.agents.map(({ id, name }) => (
              <div key={id}>{name}</div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
