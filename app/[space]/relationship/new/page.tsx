import { createRelationship } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import CheckboxList from "@/app/component/CheckboxList";
import Navigation from "@/app/component/Navigation";
import { getSpaceOr404 } from "@/lib/space";
import { getActants } from "@/sanity/queries";

export default async function NewRelationship({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  const actants = await getActants((await getSpaceOr404(space)).id);

  return (
    <>
      <Navigation title="Clauses" space={space} />
      <main className="addclause">
        <h1>Recognise a New Relationship</h1>
        <p>
          A relationship represents promises made by actants to provide another
          with a condition needed to thrive.
        </p>
        <div className="login">
          <ActionForm
            action={createRelationship.bind(null, space)}
            submitLabel="Create Relationship"
            pendingLabel="Creating..."
          >
            <label htmlFor="name" className="relName">
              Relationship Name
            </label>
            <input
              className="input"
              placeholder="Relationship name"
              id="name"
              name="name"
              type="text"
              required
            />
            <CheckboxList
              name="rightHolder"
              legend="These actant(s):"
              options={actants}
            />
            <label htmlFor="rights" className="relName">
              need these conditions to thrive:
            </label>
            <input
              className="input"
              placeholder="Rights"
              id="rights"
              name="rights"
              type="text"
              required
            />
            <CheckboxList
              name="responsibilityHolder"
              legend="And these actant(s):"
              options={actants}
            />
            <label htmlFor="responsibilities" className="relName">
              promise to care in these ways:
            </label>
            <input
              className="input"
              placeholder="Responsibilities"
              id="responsibilities"
              name="responsibilities"
              type="text"
              required
            />
          </ActionForm>
        </div>
      </main>
    </>
  );
}
