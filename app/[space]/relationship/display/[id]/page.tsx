import Link from "next/link";
import { notFound } from "next/navigation";
import cardStyles from "@/app/component/Actant.module.css";
import Avatar from "@/app/component/Avatar";
import LinkButton from "@/app/component/LinkButton";
import LocalTime from "@/app/component/LocalTime";
import Navigation from "@/app/component/Navigation";
import { getRelationship, getReportsByRelationship } from "@/sanity/queries";
import type { Person } from "@/types";
import styles from "../../relationship.module.css";

function Holders({ people }: { people: Person[] }) {
  return people.map(({ id, name, image }) => (
    <div key={id}>
      <div>{name}</div>
      <Avatar
        size={100}
        className={cardStyles.actant_img}
        alt={`actant image of ${name}`}
        src={image}
      />
    </div>
  ));
}

export default async function DisplayRelationship({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const [found, reports] = await Promise.all([
    getRelationship(id),
    getReportsByRelationship(id),
  ]);
  const relationship = found ?? notFound();

  return (
    <>
      <Navigation title="Relationship" space={space} />
      <main className="updateRelationship login">
        <div className={styles.block}>
          <strong className={styles.label}>Relationship Name </strong>
          <h1>{relationship.name}</h1>
        </div>
        <div className={styles.block}>
          <strong className={styles.label}>These actant(s): </strong>
          <Holders people={relationship.rightHolder} />
        </div>
        <div className={styles.block}>
          <strong className={styles.label}>
            need this condition to thrive:
          </strong>
          <div>{relationship.rights}</div>
        </div>
        <div className={styles.block}>
          <strong className={styles.label}>These actant(s): </strong>
          <Holders people={relationship.responsibilityHolder} />
        </div>
        <div className={styles.block}>
          <strong>promise to care in these ways:</strong>
          <div>{relationship.responsibilities}</div>
        </div>

        {reports.length > 0 && (
          <>
            <div className={styles.block}>
              <strong>Current Feedback:</strong>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Type</th>
                  <th scope="col">Vouched by</th>
                  <th scope="col">Date/Time</th>
                  <th scope="col">View details</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <th scope="row">{report.name}</th>
                    <td>{report.type}</td>
                    <td>{report.endorserCount}</td>
                    <td>
                      <LocalTime value={report.createdAt} />
                    </td>
                    <td>
                      <Link href={`/${space}/report/display/${report.id}`}>
                        Open feedback
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        <LinkButton
          href={`/${space}/report/new?relationship=${id}`}
          prefetch={false}
        >
          Provide Feedback
        </LinkButton>
      </main>
    </>
  );
}
