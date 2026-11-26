import type { User } from "@/types";

export function getInitials(user: Pick<User, "name" | "email">) {
  const words = (user.name ?? "").trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return user.email.charAt(0);
  }

  const first = words[0].charAt(0);
  const last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
  return `${first}${last}`;
}
