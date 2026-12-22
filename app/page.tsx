import Link from "next/link";
import { getSession } from "@/lib/session";
import { getAllSpaces } from "@/sanity/queries";

export default async function Home() {
  const [spaces, session] = await Promise.all([getAllSpaces(), getSession()]);

  return (
    <>
      <main className="feed">
        <h1>Welcome to Stewardship App</h1>

        <h2>Choose a space/session:</h2>
        {spaces.length > 0 ? (
          spaces.map((space) => (
            <p key={space.id}>
              <Link href={`/${space.slug}`}>{space.name}</Link>
            </p>
          ))
        ) : (
          <p>No spaces available.</p>
        )}

        {session && (
          <div style={{ marginTop: "2rem", padding: "1rem", backgroundColor: "#f8f9fa", borderRadius: "4px" }}>
            <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.9em", color: "#666" }}>
              Signed in as: {session.user?.name || session.user?.email}
            </p>
            <Link
              href="/signout"
              prefetch={false}
              style={{ 
                padding: "0.5rem 1rem", 
                backgroundColor: "#dc3545", 
                color: "white", 
                textDecoration: "none",
                borderRadius: "4px",
                display: "inline-block",
                fontSize: "0.9em"
              }}
            >
              Sign Out
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
