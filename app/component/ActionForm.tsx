"use client";

import { startTransition, useActionState } from "react";
import type { FormState } from "@/app/actions";
import { shrinkImage } from "@/lib/shrink-image";

type Props = {
  /** A server action with everything but the state and form data bound. */
  action: (state: FormState, form: FormData) => Promise<FormState>;
  submitLabel: string;
  pendingLabel?: string;
  variant?: "primary" | "warning";
  className?: string;
  children?: React.ReactNode;
};

/** A form that runs a server action and shows its progress and errors. */
export default function ActionForm({
  action,
  submitLabel,
  pendingLabel = "Saving...",
  variant = "primary",
  className,
  children,
}: Props) {
  const [state, submit, pending] = useActionState(
    async (previous: FormState, form: FormData): Promise<FormState> => {
      const image = form.get("image");
      if (image instanceof File && image.size > 0) {
        try {
          form.set("image", await shrinkImage(image));
        } catch {
          return { error: "We could not read that image. Try another file." };
        }
      }
      return action(previous, form);
    },
    {},
  );

  // React clears a form's fields after its `action` prop runs, even when the
  // save fails. Submitting by hand keeps what the person typed.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => submit(form));
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      {children}
      {state?.error && (
        <p role="alert" className="form_error">
          {state.error}
        </p>
      )}
      <button className={`button ${variant}`} disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
