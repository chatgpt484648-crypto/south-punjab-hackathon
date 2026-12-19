import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "sph_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function adminPassword() {
  return process.env.ADMIN_PASSWORD || "southpunjab2027";
}

function sign(value: string) {
  return createHmac("sha256", `${adminPassword()}::sph-admin-secret`).update(value).digest("hex");
}

export function issueToken() {
  const issued = Date.now().toString();
  return `${issued}.${sign(issued)}`;
}

export function verifyToken(token?: string | null) {
  if (!token) return false;
  const [issued, sig] = token.split(".");
  if (!issued || !sig) return false;
  const expected = sign(issued);
  if (sig.length !== expected.length) return false;
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const age = Date.now() - Number(issued);
  return Number.isFinite(age) && age >= 0 && age < MAX_AGE * 1000;
}

export function checkPassword(input: string) {
  const expected = adminPassword();
  if (typeof input !== "string" || input.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(input), Buffer.from(expected));
}

export function setSessionCookie(token: string) {
  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function clearSessionCookie() {
  cookies().set(COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export function isAdmin() {
  return verifyToken(cookies().get(COOKIE)?.value);
}

export const ADMIN_COOKIE = COOKIE;
