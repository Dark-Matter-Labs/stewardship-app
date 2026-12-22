import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { unvouchForReport, vouchForReport } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import Avatar from "@/app/component/Avatar";
import Navigation from "@/app/component/Navigation";
import { PLACEHOLDER_IMAGE } from "@/lib/images";
import { getCurrentAgent } from "@/lib/session";
import { getReport } from "@/sanity/queries";
import styles from "./report.module.css";

export default async function DisplayReport({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const [found, agent] = await Promise.all([getReport(id), getCurrentAgent()]);
  const report = found ?? notFound();

  const isMe = (personId?: string) =>
    !!personId && !!agent?.ids.includes(personId);
  const isReporter = isMe(report.reporter?.id);
  const hasVouched = report.endorsers.some((endorser) => isMe(endorser.id));

  return (
    <>
      <Navigation title="Feedback" space={space} />
      <main className="updateReport login">
        <h1>Feedback: {report.name}</h1>
        <div className={styles.block}></div>
        <Image
          src={report.image || PLACEHOLDER_IMAGE}
          width={450}
          height={145}
          alt="report image"
        />
        <div className={styles.block}>
          <strong>Feedback Type</strong>
          <div>{report.type}</div>
        </div>
        <div className={styles.block}>
          <strong>Feedback Relationship</strong>
          <div>
            {report.relationship && (
              <Link
                href={`/${space}/relationship/display/${report.relationship.id}`}
              >
                {report.relationship.name}
              </Link>
            )}
          </div>
        </div>
        <div className={styles.block}>
          <strong>Feedback Content</strong>
          <div>{report.content}</div>
        </div>
        <div className={styles.reporter}>
          <strong>Feedback Provider</strong>
          <Avatar
            src={report.reporter?.image}
            size={65}
            alt="reporter image"
          />
          <div>{report.reporter?.name}</div>
        </div>
        <div className={styles.endorser}>
          <strong>This has been vouched for by:</strong>
          {report.endorsers.map((endorser) => (
            <Avatar
              key={endorser.id}
              src={endorser.image}
              size={65}
              alt={endorser.name}
            />
          ))}
        </div>
        {agent && !isReporter && !hasVouched && (
          <ActionForm
            key="vouch"
            action={vouchForReport.bind(null, id)}
            submitLabel="Vouch"
          />
        )}
        {hasVouched && (
          <ActionForm
            key="unvouch"
            action={unvouchForReport.bind(null, id)}
            submitLabel="Unvouch"
            variant="warning"
          />
        )}
      </main>
    </>
  );
}
