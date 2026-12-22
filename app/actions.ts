"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentAgent } from "@/lib/session";
import { client } from "@/sanity/client";
import {
  imageReference,
  keyedReference,
  reference,
  slug,
} from "@/sanity/documents";
import {
  SANITY_TAG,
  allInSpace,
  getReportVouches,
  getSpace,
  isOwner,
  type OwnedType,
} from "@/sanity/queries";
import { REPORT_TYPES } from "@/lib/report-types";
import type { Agent } from "@/types";

// Every export here is a public endpoint. Each one checks the session itself
// and treats all of its arguments as untrusted.

export type FormState = { error?: string };

/** An error whose message is safe to show to the user. */
class UserError extends Error {}

const IMAGE_TYPES = ["image/png", "image/jpeg"];

async function requireAgent(): Promise<Agent> {
  const agent = await getCurrentAgent();
  if (!agent) {
    throw new UserError(
      "We could not find an agent profile for you. Sign out, then sign in again from this page.",
    );
  }
  return agent;
}

async function requireOwner(type: OwnedType, id: string) {
  const agent = await requireAgent();
  if (!(await isOwner(type, id, agent.ids))) {
    throw new UserError("You do not have permission to change this.");
  }
}

async function requireSpaceId(spaceSlug: string) {
  const space = await getSpace(spaceSlug);
  if (!space) throw new UserError("This space does not exist.");
  return space.id;
}

async function requireInSpace(type: string, ids: string[], spaceId: string) {
  if (!(await allInSpace(type, ids, spaceId))) {
    throw new UserError("One of the selected items is not in this space.");
  }
}

function text(form: FormData, field: string) {
  const value = form.get(field);
  if (typeof value !== "string" || !value.trim()) {
    throw new UserError("Please fill in every field.");
  }
  return value.trim();
}

function idList(form: FormData, field: string) {
  return form.getAll(field).filter((id): id is string => typeof id === "string");
}

function imageFile(form: FormData) {
  const file = form.get("image");
  if (!(file instanceof File) || file.size === 0) {
    throw new UserError("Please upload an image.");
  }
  if (!IMAGE_TYPES.includes(file.type)) {
    throw new UserError("The image must be a PNG or JPEG.");
  }
  return file;
}

async function uploadImage(file: File) {
  const asset = await client.assets.upload("image", file, {
    filename: file.name,
    contentType: file.type,
  });
  return imageReference(asset._id);
}

function isReferencedError(error: unknown) {
  return (error as { statusCode?: number } | null)?.statusCode === 409;
}

/**
 * Runs a mutation and turns failures into a form message. The redirect happens
 * outside the try block because redirect() works by throwing.
 */
async function mutate(
  run: () => Promise<unknown>,
  redirectTo?: string,
): Promise<FormState> {
  try {
    await run();
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("Mutation failed:", error);
    return { error: "Something went wrong. Please try again." };
  }
  revalidateTag(SANITY_TAG);
  if (redirectTo) redirect(redirectTo);
  return {};
}

// Create

export async function createActant(
  space: string,
  _state: FormState,
  form: FormData,
) {
  return mutate(async () => {
    await requireAgent();
    const spaceId = await requireSpaceId(space);
    const name = text(form, "name");
    const agentIds = idList(form, "agents");
    const file = imageFile(form);
    await requireInSpace("agent", agentIds, spaceId);

    await client.create({
      _type: "actant",
      space: reference(spaceId),
      name,
      slug: slug(name),
      image: await uploadImage(file),
      agents: agentIds.map(keyedReference),
    });
  }, `/${space}`);
}

export async function createRelationship(
  space: string,
  _state: FormState,
  form: FormData,
) {
  return mutate(async () => {
    const agent = await requireAgent();
    const spaceId = await requireSpaceId(space);
    const name = text(form, "name");
    const rights = text(form, "rights");
    const responsibilities = text(form, "responsibilities");
    const rightHolders = idList(form, "rightHolder");
    const responsibilityHolders = idList(form, "responsibilityHolder");
    await requireInSpace(
      "actant",
      [...rightHolders, ...responsibilityHolders],
      spaceId,
    );

    await client.create({
      _type: "clause",
      space: reference(spaceId),
      name,
      slug: slug(name),
      rights,
      responsibilities,
      rightHolder: rightHolders.map(keyedReference),
      responsibilityHolder: responsibilityHolders.map(keyedReference),
      createdBy: reference(agent.id),
    });
  }, `/${space}`);
}

export async function createReport(
  space: string,
  _state: FormState,
  form: FormData,
) {
  return mutate(async () => {
    const agent = await requireAgent();
    const spaceId = await requireSpaceId(space);
    const name = text(form, "name");
    const type = text(form, "type");
    const content = text(form, "content");
    const relationshipId = text(form, "relationship");
    const file = imageFile(form);
    if (!REPORT_TYPES.some(({ value }) => value === type)) {
      throw new UserError("Please choose a feedback type.");
    }
    await requireInSpace("clause", [relationshipId], spaceId);

    await client.create({
      _type: "report",
      space: reference(spaceId),
      name,
      slug: slug(name),
      type,
      content,
      clause: reference(relationshipId),
      image: await uploadImage(file),
      reporter: reference(agent.id),
    });
  }, `/${space}`);
}

// Update

export async function updateActant(
  space: string,
  id: string,
  _state: FormState,
  form: FormData,
) {
  return mutate(async () => {
    await requireOwner("actant", id);
    const name = text(form, "name");
    await client.patch(id).set({ name, slug: slug(name) }).commit();
  }, `/${space}/actant`);
}

export async function updateRelationship(
  space: string,
  id: string,
  _state: FormState,
  form: FormData,
) {
  return mutate(async () => {
    await requireOwner("clause", id);
    const name = text(form, "name");
    await client
      .patch(id)
      .set({
        name,
        slug: slug(name),
        rights: text(form, "rights"),
        responsibilities: text(form, "responsibilities"),
      })
      .commit();
  }, `/${space}`);
}

export async function updateReport(
  space: string,
  id: string,
  _state: FormState,
  form: FormData,
) {
  return mutate(async () => {
    await requireOwner("report", id);
    const name = text(form, "name");
    await client
      .patch(id)
      .set({ name, slug: slug(name), content: text(form, "content") })
      .commit();
  }, `/${space}/report`);
}

// Remove

async function remove(type: OwnedType, id: string) {
  await requireOwner(type, id);
  try {
    await client.delete(id);
  } catch (error) {
    if (isReferencedError(error)) {
      throw new UserError(
        "This cannot be removed while relationships or feedback still refer to it.",
      );
    }
    throw error;
  }
}

export async function removeActant(space: string, id: string) {
  return mutate(() => remove("actant", id), `/${space}/actant`);
}

export async function removeRelationship(space: string, id: string) {
  return mutate(() => remove("clause", id), `/${space}`);
}

export async function removeReport(space: string, id: string) {
  return mutate(() => remove("report", id), `/${space}/report`);
}

// Vouching

export async function vouchForReport(id: string) {
  return mutate(async () => {
    const agent = await requireAgent();
    const report = await getReportVouches(id);
    if (!report) throw new UserError("This feedback no longer exists.");
    if (agent.ids.includes(report.reporterId)) {
      throw new UserError("You cannot vouch for your own feedback.");
    }
    if (report.endorserIds.some((e) => agent.ids.includes(e))) return;

    await client
      .patch(id)
      .setIfMissing({ endorsers: [] })
      .insert("after", "endorsers[-1]", [keyedReference(agent.id)])
      .commit();
  });
}

export async function unvouchForReport(id: string) {
  return mutate(async () => {
    const agent = await requireAgent();
    if (!(await getReportVouches(id))) {
      throw new UserError("This feedback no longer exists.");
    }
    await client
      .patch(id)
      .unset(agent.ids.map((agentId) => `endorsers[_ref=="${agentId}"]`))
      .commit();
  });
}
