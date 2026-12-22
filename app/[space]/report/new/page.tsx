import { createReport } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import ImageInput from "@/app/component/ImageInput";
import Navigation from "@/app/component/Navigation";
import { REPORT_TYPES } from "@/lib/report-types";
import { getSpaceOr404 } from "@/lib/space";
import { getRelationships } from "@/sanity/queries";

export default async function NewReport({
  params,
  searchParams,
}: {
  params: Promise<{ space: string }>;
  searchParams: Promise<{ relationship?: string }>;
}) {
  const { space } = await params;
  const { relationship: selected } = await searchParams;
  const relationships = await getRelationships((await getSpaceOr404(space)).id);

  return (
    <>
      <Navigation title="Feedback" space={space} />
      <main className="addclause">
        <h1>Provide Feedback</h1>
        <div className="login">
          <ActionForm
            className="createReport"
            action={createReport.bind(null, space)}
            submitLabel="Create Feedback"
            pendingLabel="Creating..."
          >
            <label htmlFor="name">
              <b>Feedback Name</b>
            </label>
            <input
              className="input"
              placeholder="Feedback name"
              id="name"
              name="name"
              type="text"
              required
            />
            <div className="dropdownGroup">
              <div className="dropdownHeader">
                <label htmlFor="type">Feedback Type</label>
              </div>
              <select id="type" name="type">
                {REPORT_TYPES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="dropdownGroup">
              <div className="dropdownHeader">
                <label htmlFor="relationship">Relationship</label>
              </div>
              <select
                id="relationship"
                name="relationship"
                defaultValue={selected}
              >
                {relationships.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <label htmlFor="content">
              <b>Feedback Content</b>
            </label>
            <textarea
              className="input"
              placeholder="Feedback content"
              id="content"
              name="content"
              required
            />
            <div>
              <b>Feedback Evidence</b>
            </div>
            <ImageInput label="Photo Upload" />
          </ActionForm>
        </div>
      </main>
    </>
  );
}
