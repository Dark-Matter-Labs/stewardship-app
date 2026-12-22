import { notFound } from "next/navigation";
import { updateReport } from "@/app/actions";
import ActionForm from "@/app/component/ActionForm";
import Navigation from "@/app/component/Navigation";
import { getReport } from "@/sanity/queries";

export default async function UpdateReport({
  params,
}: {
  params: Promise<{ space: string; id: string }>;
}) {
  const { space, id } = await params;
  const report = (await getReport(id)) ?? notFound();

  return (
    <>
      <Navigation title="Report" space={space} />
      <main className="updateReport login">
        <h1>Update Report</h1>
        <ActionForm
          action={updateReport.bind(null, space, id)}
          submitLabel="Update Report"
        >
          <label htmlFor="name">
            <b>Report Name</b>
          </label>
          <input
            className="input"
            placeholder="Report name"
            id="name"
            name="name"
            type="text"
            defaultValue={report.name}
            required
          />
          <label htmlFor="content">
            <b>Report Content</b>
          </label>
          <textarea
            className="input"
            placeholder="Report content"
            id="content"
            name="content"
            defaultValue={report.content}
            required
          />
        </ActionForm>
      </main>
    </>
  );
}
