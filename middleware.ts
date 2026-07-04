import { NextRequest, NextResponse } from "next/server";

/**
 * Demo-only gate for the POC deployment. Real auth is two separate mechanisms:
 * fan-facing pages sit behind Barcelona's own app auth, and app/api/partner/
 * routes sit behind OAuth2 client credentials scoped to Barcelona's tenant in
 * Telgea's Auth and RBAC layer. This middleware collapses both into one
 * basic-auth check so the whole POC can be shared behind a single login.
 */
const BASIC_AUTH_USERNAME = "telgea";
const BASIC_AUTH_PASSWORD = "barcelona2026";

function isAuthorized(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Basic ")) {
    return false;
  }

  const base64Credentials = authHeader.slice("Basic ".length);
  const decoded = atob(base64Credentials);
  const separatorIndex = decoded.indexOf(":");
  if (separatorIndex === -1) {
    return false;
  }

  const username = decoded.slice(0, separatorIndex);
  const password = decoded.slice(separatorIndex + 1);

  return username === BASIC_AUTH_USERNAME && password === BASIC_AUTH_PASSWORD;
}

export function middleware(request: NextRequest) {
  if (isAuthorized(request)) {
    return NextResponse.next();
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Telgea White Label POC"',
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
