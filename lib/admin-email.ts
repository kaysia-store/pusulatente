export function isAllowedEmail(email: string | null | undefined) {
  const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!admin) return true;
  return (email ?? "").toLowerCase() === admin;
}
