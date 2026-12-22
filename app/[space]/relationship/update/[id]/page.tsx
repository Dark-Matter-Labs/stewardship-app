import { notFound } from "next/navigation";
import { updateRelationship } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import Navigation from "@/app/component/Navigation";
import { getRelationship } from "@/sanity/queries";

const FIELDS = [
  { name: "name", label: "Relationship Name" },
  { name: "rights", label: "Rights" },
  { name: "responsibilities", label: "Responsibilities" },
] as const;

export default async function UpdateRelationship({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const relationship = (await getRelationship(id)) ?? notFound();

  return (
    <>
      <Navigation title="Relationship" space={space} />
      <main className="updateRelationship login">
        <h1>Update Relationship</h1>
        <ActionForm
          action={updateRelationship.bind(null, space, id)}
          submitLabel="Update Relationship"
        >
          {FIELDS.map(({ name, label }) => (
            <div key={name}>
              <label htmlFor={name}>
                <b>{label}</b>
              </label>
              <input
                className="input"
                placeholder={label}
                id={name}
                name={name}
                type="text"
                defaultValue={relationship[name] ?? ""}
                required
              />
            </div>
          ))}
        </ActionForm>
      </main>
    </>
  );
}
