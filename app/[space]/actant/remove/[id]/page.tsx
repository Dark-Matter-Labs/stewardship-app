import { notFound } from "next/navigation";
import { removeActant } from "@/app/actions";
import RemovePage from "@/app/component/RemovePage";
import { getActant } from "@/sanity/queries";

export default async function RemoveActant({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const { name } = (await getActant(id)) ?? notFound();

  return (
    <RemovePage
      title="Actant"
      space={space}
      name={name}
      backHref={`/${space}/actant/update`}
      action={removeActant.bind(null, space, id)}
    />
  );
}
