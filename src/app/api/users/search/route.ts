import { NextResponse, type NextRequest } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { getSessionToken } from "@/lib/auth/session";
import type { ProjectPerson } from "@/types";

type UsersResponse = {
  users: ProjectPerson[];
};

type ProfileResponse = {
  user: { id: string };
};

export async function GET(request: NextRequest) {
  const token = await getSessionToken();
  if (!token) {
    return NextResponse.json({ users: [] }, { status: 401 });
  }

  const query = request.nextUrl.searchParams.get("query")?.trim() ?? "";
  if (query.length < 2) {
    return NextResponse.json({ users: [] });
  }

  try {
    const [{ users }, { user: currentUser }] = await Promise.all([
      apiFetch<UsersResponse>(`/users/search?query=${encodeURIComponent(query)}`, { token }),
      apiFetch<ProfileResponse>("/auth/profile", { token }),
    ]);
    return NextResponse.json({
      users: users
        .filter((user) => user.id !== currentUser.id)
        .map((user) => ({ ...user, name: user.name ?? null })),
    });
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 500;
    return NextResponse.json({ users: [] }, { status });
  }
}
