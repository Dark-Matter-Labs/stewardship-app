import { notFound } from "next/navigation";
import { removeRelationship } from "@/app/actions";
import RemovePage from "@/app/component/RemovePage";
import { getRelationship } from "@/sanity/queries";

export default async function RemoveRelationship({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const { name } = (await getRelationship(id)) ?? notFound();

  return (
    <RemovePage
      title="Relationship"
      space={space}
      name={name}
      backHref={`/${space}/relationship/update`}
      action={removeRelationship.bind(null, space, id)}
    />
  );
}
