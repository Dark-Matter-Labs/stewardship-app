import Link from "next/link";
import { getSession } from "@/lib/session";

const LEFT_LINKS = {
  Back: "",
  Home: "",
  Profile: "/profile",
};

export default async function Navigation({
  title,
  left = "Back",
  space,
}: {
  title: string;
  left?: keyof typeof LEFT_LINKS;
  space: string;
}) {
  const session = await getSession();

  return (
    <div className="navigation">
      <ul>
        <li>
          {(left !== "Profile" || session) && (
            <Link href={`/${space}${LEFT_LINKS[left]}`}>{left}</Link>
          )}
        </li>
        <li className="stretch">
          <div>{title}</div>
        </li>
        <li>
          {session && (
            <Link href="/signout" prefetch={false}>
              Sign out
            </Link>
          )}
        </li>
      </ul>
    </div>
  );
}
