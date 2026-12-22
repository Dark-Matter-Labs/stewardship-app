import type { NextAuthOptions } from "next-auth";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { client } from "@/sanity/client";
import { keyedReference, reference, slug } from "@/sanity/documents";
import { SANITY_TAG, getAgentByEmail, getSpace } from "@/sanity/queries";

type Profile = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

/**
 * First sign-in from a space: add the person to it as an agent, plus an actant
 * that the agent stewards.
 */
async function createAgentOnFirstSignIn({ name, email, image }: Profile) {
  const originSegment = (await cookies()).get("loginOriginSegment")?.value;
  if (!originSegment || !email) return;

  const space = await getSpace(originSegment);
  if (!space || (await getAgentByEmail(email))) return;

  // GitHub names are optional.
  const displayName = name || email.split("@")[0];
  // Google serves a 96px avatar unless the size suffix is dropped.
  const imgLink = image?.replace("=s96-c", "") ?? "";
  const agentId = crypto.randomUUID();

  // One transaction, so a failure cannot leave an agent without its actant.
  await client
    .transaction()
    .create({
      _type: "agent",
      _id: agentId,
      email,
      name: `${displayName} - Agent`,
      space: reference(space.id),
      imgLink,
    })
    .create({
      _type: "actant",
      _id: crypto.randomUUID(),
      name: displayName,
      space: reference(space.id),
      imgLink,
      slug: slug(displayName),
      agents: [keyedReference(agentId)],
    })
    .commit();
  // updateTag only works in server actions. Expire now, so the person sees
  // themselves in the space they land on.
  revalidateTag(SANITY_TAG, { expire: 0 });
}

const THIRTY_DAYS = 30 * 24 * 60 * 60;

export const options: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  pages: {
    signIn: "/login",
    signOut: "/signout",
    error: "/api/auth/error",
  },
  callbacks: {
    async signIn({ user }) {
      try {
        await createAgentOnFirstSignIn(user);
      } catch (error) {
        // A Sanity failure should not lock people out.
        console.error("Could not create agent on sign-in:", error);
      }
      return true;
    },
  },
  session: { strategy: "jwt", maxAge: THIRTY_DAYS },
};
