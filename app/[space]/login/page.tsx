import { redirect } from "next/navigation";

/** Old address. Sign-in only supports GitHub and Google, on the shared page. */
export default async function SpaceLogin({
  params,
}: {
  params: Promise<{ space: string }>;
}) {
  const { space } = await params;
  redirect(`/login?callbackUrl=/${space}`);
}
