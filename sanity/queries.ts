import "server-only";
import { groq } from "next-sanity";
import type {
  Actant,
  Agent,
  Person,
  Relationship,
  Report,
  ReportSummary,
  Space,
} from "@/types";
import { client } from "./client";

/** Cache tag shared by every cached read. Mutations revalidate it. */
export const SANITY_TAG = "sanity";

type Params = Record<string, string | string[]>;

/** Content reads. Edits made in the Studio show up within a minute. */
function read<T>(query: string, params: Params = {}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: { revalidate: 60, tags: [SANITY_TAG] },
  });
}

/** Reads that decide who someone is or what they may do. */
function readFresh<T>(query: string, params: Params): Promise<T> {
  return client.fetch<T>(query, params, { cache: "no-store" });
}

const person = groq`{
  "id": _id,
  name,
  "image": coalesce(image.asset->url, imgLink)
}`;

const relationship = groq`{
  "id": _id,
  name,
  rights,
  responsibilities,
  "rightHolder": coalesce(rightHolder[defined(@->_id)]->${person}, []),
  "responsibilityHolder": coalesce(responsibilityHolder[defined(@->_id)]->${person}, [])
}`;

const reportSummary = groq`{
  "id": _id,
  name,
  type,
  "image": image.asset->url,
  reporter->${person},
  "endorserCount": count(coalesce(endorsers, [])),
  "createdAt": _createdAt
}`;

// Spaces

export function getAllSpaces() {
  return read<Space[]>(
    groq`*[_type == "space" && defined(slug.current)] | order(name asc) {
      "id": _id, name, "slug": slug.current
    }`,
  );
}

export function getSpace(slug: string) {
  return read<Space | null>(
    groq`*[_type == "space" && slug.current == $slug][0] {
      "id": _id, name, "slug": slug.current
    }`,
    { slug },
  );
}

// Agents

export function getAgentByEmail(email: string) {
  return readFresh<Agent | null>(
    groq`*[_type == "agent" && email == $email][0] {
      "id": _id,
      name,
      motto,
      "image": coalesce(image.asset->url, imgLink),
      "ids": *[_type == "agent" && email == $email]._id
    }`,
    { email },
  );
}

export function getAgents(spaceId: string) {
  return read<Person[]>(
    groq`*[_type == "agent" && space._ref == $spaceId] | order(name asc) ${person}`,
    { spaceId },
  );
}

// Actants

const actant = groq`{
  "id": _id,
  name,
  "image": coalesce(image.asset->url, imgLink),
  "agents": coalesce(agents[defined(@->_id)]->${person}, [])
}`;

export function getActants(spaceId: string) {
  return read<Actant[]>(
    groq`*[_type == "actant" && space._ref == $spaceId] | order(name asc) ${actant}`,
    { spaceId },
  );
}

export function getActantsByAgent(agentIds: string[]) {
  return read<Actant[]>(
    groq`*[_type == "actant" && count(agents[_ref in $agentIds]) > 0] | order(name asc) ${actant}`,
    { agentIds },
  );
}

export function getActant(id: string) {
  return read<Actant | null>(
    groq`*[_type == "actant" && _id == $id][0] ${actant}`,
    { id },
  );
}

// Relationships (stored as "clause" documents)

export function getRelationships(spaceId: string) {
  return read<Relationship[]>(
    groq`*[_type == "clause" && space._ref == $spaceId] ${relationship}`,
    { spaceId },
  );
}

export function getRelationshipsByAgent(agentIds: string[]) {
  return read<Relationship[]>(
    groq`*[_type == "clause" && createdBy._ref in $agentIds] ${relationship}`,
    { agentIds },
  );
}

export function getRelationship(id: string) {
  return read<Relationship | null>(
    groq`*[_type == "clause" && _id == $id][0] ${relationship}`,
    { id },
  );
}

// Reports

export function getReports(spaceId: string) {
  return read<ReportSummary[]>(
    groq`*[_type == "report" && space._ref == $spaceId] | order(_createdAt desc) ${reportSummary}`,
    { spaceId },
  );
}

export function getReportsByAgent(spaceId: string, agentIds: string[]) {
  return read<ReportSummary[]>(
    groq`*[_type == "report" && space._ref == $spaceId && reporter._ref in $agentIds] | order(_createdAt desc) ${reportSummary}`,
    { spaceId, agentIds },
  );
}

export function getReportsByRelationship(relationshipId: string) {
  return read<ReportSummary[]>(
    groq`*[_type == "report" && clause._ref == $relationshipId] | order(_createdAt asc) ${reportSummary}`,
    { relationshipId },
  );
}

export function getReport(id: string) {
  return read<Report | null>(
    groq`*[_type == "report" && _id == $id][0] {
      "id": _id,
      name,
      type,
      content,
      "image": image.asset->url,
      "relationship": clause->{"id": _id, name},
      reporter->${person},
      "endorsers": coalesce(endorsers[defined(@->_id)]->${person}, [])
    }`,
    { id },
  );
}

// Permission checks

export type OwnedType = "actant" | "clause" | "report";

/** Agents may change the actants they care for and what they created. */
const ownerFilter: Record<OwnedType, string> = {
  actant: groq`count(agents[_ref in $agentIds]) > 0`,
  clause: groq`createdBy._ref in $agentIds`,
  report: groq`reporter._ref in $agentIds`,
};

export function isOwner(type: OwnedType, id: string, agentIds: string[]) {
  return readFresh<boolean>(
    groq`count(*[_type == $type && _id == $id && ${ownerFilter[type]}]) > 0`,
    { type, id, agentIds },
  );
}

/** True when every id is a document of this type in this space. */
export async function allInSpace(type: string, ids: string[], spaceId: string) {
  const unique = Array.from(new Set(ids));
  const count = await readFresh<number>(
    groq`count(*[_type == $type && space._ref == $spaceId && _id in $ids])`,
    { type, spaceId, ids: unique },
  );
  return count === unique.length;
}

export function getReportVouches(id: string) {
  return readFresh<{ reporterId: string; endorserIds: string[] } | null>(
    groq`*[_type == "report" && _id == $id][0] {
      "reporterId": reporter._ref,
      "endorserIds": coalesce(endorsers[]._ref, [])
    }`,
    { id },
  );
}
