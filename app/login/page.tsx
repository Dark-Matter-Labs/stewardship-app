import { redirect } from "next/navigation";
import { safeCallbackUrl } from "@/lib/callback-url";
import { getSession } from "@/lib/session";
import SignInButtons from "./SignInButtons";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const callbackUrl = safeCallbackUrl((await searchParams).callbackUrl);
  if (await getSession()) redirect(callbackUrl);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Sign In</h1>
      <p>Please sign in to continue</p>

      {callbackUrl !== "/" && (
        <p style={{ fontSize: "0.9em", color: "#666", marginBottom: "1rem" }}>
          You will be redirected to: <code>{callbackUrl}</code>
        </p>
      )}

      <SignInButtons callbackUrl={callbackUrl} />
    </div>
  );
}
