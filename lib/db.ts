import { Position } from "@/types/position";

const globalDatabase = global as any;

if (!globalDatabase.db) {
    globalDatabase.db = {
        positions: {
            "1": { id: "1", name: "CEO", status: "active", parentId: null },
            "2": { id: "2", name: "CTO", status: "active", parentId: "1" },
            "3": { id: "3", name: "CFO", status: "active", parentId: "1" },
            "4": { id: "4", name: "Project Manager", status: "active", parentId: "2" },
            "5": { id: "5", name: "Product Owner", status: "active", parentId: "4" },
        },
        currentId: 6,
    };
}

export const mockDb = globalDatabase.db;
