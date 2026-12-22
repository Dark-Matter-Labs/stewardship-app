import Link from "next/link";
import type { Actant as ActantType } from "@/types";
import Actant from "./Actant";

export default function Actants({
  actants,
  space,
  agentImage,
}: {
  actants: ActantType[];
  space: string;
  agentImage?: string | null;
}) {
  return actants.map(({ id, name, image }) => (
    <Link key={id} href={`/${space}/actant/display/${id}`} className="card">
      <Actant name={name} image={image} agentImage={agentImage} />
    </Link>
  ));
}
