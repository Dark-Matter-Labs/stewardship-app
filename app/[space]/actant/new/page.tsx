import { createActant } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import CheckboxList from "@/app/component/CheckboxList";
import ImageInput from "@/app/component/ImageInput";
import Navigation from "@/app/component/Navigation";
import { getSpaceOr404 } from "@/lib/space";
import { getAgents } from "@/sanity/queries";

export default async function NewActant({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const agents = await getAgents((await getSpaceOr404(space)).id);

  return (
    <>
      <Navigation title="Actant" space={space} />
      <main className="addactant">
        <h1>Recognise Actant</h1>
        <ActionForm
          action={createActant.bind(null, space)}
          submitLabel="Add Actant"
          pendingLabel="Adding..."
        >
          <label htmlFor="name">Actant Name:</label>
          <input type="text" id="name" name="name" className="input" required />
          <ImageInput label="Upload Photo" />
          <CheckboxList
            name="agents"
            legend="Select agents as stewards:"
            options={agents}
          />
        </ActionForm>
      </main>
    </>
  );
}
