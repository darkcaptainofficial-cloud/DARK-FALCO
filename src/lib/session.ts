import { cookies } from "next/headers";
import crypto from "crypto";

export const SESSION_COOKIE = "df_session";

/** Read the current anonymous session id, if one exists. */
export async function getSessionId(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value;
}

/** Read the session id or mint a new anonymous one (sets the cookie). */
export async function getOrCreateSessionId(): Promise<{
  sessionId: string;
  isNew: boolean;
}> {
  const store = await cookies();
  const existing = store.get(SESSION_COOKIE)?.value;
  if (existing) return { sessionId: existing, isNew: false };
  const sessionId = crypto.randomBytes(18).toString("hex");
  store.set(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180, // 180 days
  });
  return { sessionId, isNew: true };
}
