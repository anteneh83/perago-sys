import { NextResponse } from "next/server";
import { Position } from "@/types/position";
import { mockDb } from "@/lib/db";

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = params.id;
    try {
        const body: Position = await request.json();
        if (!mockDb.positions[id]) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }

        mockDb.positions[id] = {
            ...mockDb.positions[id],
            ...body,
            id
        };

        return NextResponse.json(mockDb.positions[id]);
    } catch (error) {
        return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = params.id;
    if (!mockDb.positions[id]) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Hard delete for simplicity
    delete mockDb.positions[id];
    Object.keys(mockDb.positions).forEach(key => {
        if (mockDb.positions[key].parentId === id) {
            // cascade or assign to null, we will assign to null to keep the nodes
            mockDb.positions[key].parentId = null;
        }
    });

    return NextResponse.json({ success: true, id });
}
