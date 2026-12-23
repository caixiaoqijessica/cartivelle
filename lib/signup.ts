/**
 * The email sign-up stays hidden until an email service is connected and a privacy
 * notice is live. Then set NEXT_PUBLIC_SIGNUP_ENABLED=1 in the Vercel project.
 */
export const SIGNUP_ENABLED = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === "1";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}
