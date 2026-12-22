import { notFound } from "next/navigation";
import { updateActant } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import Navigation from "@/app/component/Navigation";
import { getActant } from "@/sanity/queries";

export default async function UpdateActant({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const actant = (await getActant(id)) ?? notFound();

  return (
    <>
      <Navigation title="Actant" space={space} />
      <main className="allactant">
        <h1>Update Actant {actant.name}</h1>
        <ActionForm
          action={updateActant.bind(null, space, id)}
          submitLabel="Update Actant"
        >
          <label htmlFor="name">Actant Name:</label>
          <input
            className="input"
            id="name"
            name="name"
            type="text"
            defaultValue={actant.name}
            required
          />
        </ActionForm>
      </main>
    </>
  );
}
