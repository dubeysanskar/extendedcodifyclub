import { NextResponse } from "next/server";
import { getUsers, addUser, updateUser, getUserByClerkId } from "../store";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const skill = searchParams.get("skill");
    const clerkId = searchParams.get("clerkId");

    // If clerkId is provided, return that specific user
    if (clerkId) {
        const user = getUserByClerkId(clerkId);
        return NextResponse.json({ user });
    }

    const users = getUsers(skill);
    return NextResponse.json({ users });
}

export async function POST(request) {
    const body = await request.json();

    // If user has an ID, try update first — if not found, addUser handles it
    if (body.id) {
        const updated = updateUser(body.id, body);
        return NextResponse.json({ user: updated });
    }

    // addUser now checks clerkId, then name — so Clerk-linked profiles persist
    const user = addUser(body);
    return NextResponse.json({ user }, { status: 201 });
}
