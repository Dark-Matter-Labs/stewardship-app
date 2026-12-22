"use client";

import { useFormState, useFormStatus } from "react-dom";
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

function SubmitButton({
  submitLabel,
  pendingLabel = "Saving...",
  variant = "primary",
}: Pick<Props, "submitLabel" | "pendingLabel" | "variant">) {
  const { pending } = useFormStatus();
  return (
    <button className={`button ${variant}`} disabled={pending}>
      {pending ? pendingLabel : submitLabel}
    </button>
  );
}

/** A form that runs a server action and shows its progress and errors. */
export default function ActionForm({
  action,
  className,
  children,
  ...button
}: Props) {
  const [state, submit] = useFormState(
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

  return (
    <form action={submit} className={className}>
      {children}
      {state?.error && (
        <p role="alert" className="form_error">
          {state.error}
        </p>
      )}
      <SubmitButton {...button} />
    </form>
  );
}
