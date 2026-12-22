import "server-only";
import { notFound } from "next/navigation";
import { getSpace } from "@/sanity/queries";

export async function getSpaceOr404(slug: string) {
  return (await getSpace(slug)) ?? notFound();
}
