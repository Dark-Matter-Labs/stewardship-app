import { notFound } from "next/navigation";
import { removeReport } from "@/app/actions";
import RemovePage from "@/app/component/RemovePage";
import { getReport } from "@/sanity/queries";

export default async function RemoveReport({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const { name } = (await getReport(id)) ?? notFound();

  return (
    <RemovePage
      title="Feedback"
      space={space}
      name={name}
      backHref={`/${space}/report/update`}
      action={removeReport.bind(null, space, id)}
    />
  );
}
