import { NextResponse } from "next/server";
import { Position } from "@/types/position";
import { mockDb } from "@/lib/db";

export async function GET() {
    return NextResponse.json(mockDb.positions);
}

export async function POST(request: Request) {
    try {
        const body: Omit<Position, "id"> = await request.json();
        const newId = String(mockDb.currentId++);
        const newPosition: Position = { id: newId, ...body, status: "active" };

        mockDb.positions[newId] = newPosition;

        return NextResponse.json(newPosition, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
}
