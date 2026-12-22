import { redirect } from "next/navigation";

/** Old address. Sign-in only supports GitHub and Google, on the shared page. */
export default function SpaceLogin({ params }: { params: { space: string } }) {
  redirect(`/login?callbackUrl=/${params.space}`);
}
