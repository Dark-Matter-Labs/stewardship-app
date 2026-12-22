import "server-only";
import { cache } from "react";
import { getServerSession } from "next-auth/next";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { getAgentByEmail } from "@/sanity/queries";

/** The signed-in session, read once per request. */
export const getSession = cache(() => getServerSession(options));

/** The agent that belongs to the signed-in email, or null. */
export const getCurrentAgent = cache(async () => {
  const email = (await getSession())?.user?.email;
  return email ? getAgentByEmail(email) : null;
});
