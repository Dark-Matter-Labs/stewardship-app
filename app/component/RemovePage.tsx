import type { FormState } from "@/app/actions";
import ActionForm from "./ActionForm";
import LinkButton from "./LinkButton";
import Navigation from "./Navigation";

/** Asks before deleting. Opening the page changes nothing. */
export default function RemovePage({
  title,
  space,
  name,
  backHref,
  action,
}: {
  title: string;
  space: string;
  name: string;
  backHref: string;
  action: () => Promise<FormState>;
}) {
  return (
    <>
      <Navigation title={title} space={space} />
      <main className="allactant">
        <h1>Remove {name}?</h1>
        <p>This cannot be undone.</p>
        <ActionForm
          action={action}
          submitLabel="Remove"
          pendingLabel="Removing..."
          variant="warning"
        />
        <LinkButton href={backHref} variant="secondary">
          Cancel
        </LinkButton>
      </main>
    </>
  );
}
