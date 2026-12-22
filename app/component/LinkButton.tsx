import Link from "next/link";

export default function LinkButton({
  href,
  variant = "primary",
  prefetch,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  prefetch?: false;
  children: React.ReactNode;
}) {
  return (
    <div className="button_row">
      <Link href={href} prefetch={prefetch} className={`button ${variant}`}>
        {children}
      </Link>
    </div>
  );
}
