import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

/** Send signed-out visitors to the login page before they reach a create form. */
export async function middleware(request: NextRequest) {
  if (await getToken({ req: request })) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const signInUrl = new URL("/login", request.url);
  signInUrl.searchParams.set("callbackUrl", pathname + search);

  const response = NextResponse.redirect(signInUrl);
  // Read by the sign-in callback, which adds new users to this space.
  response.cookies.set("loginOriginSegment", pathname.split("/")[1], {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 5,
    path: "/",
  });
  return response;
}

export const config = {
  matcher: [
    "/:space/report/new",
    "/:space/actant/new",
    "/:space/relationship/new",
  ],
};
