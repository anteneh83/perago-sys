import { Position } from "@/types/position";

export const buildTree = (items: Position[]) => {
  const map = new Map<string, Position & { children: Position[] }>();
  const roots: (Position & { children: Position[] })[] = [];

  for (const item of items) {
    map.set(item.id, { ...item, children: [] });
  }

  for (const item of items) {
    if (!item.parentId) {
      roots.push(map.get(item.id)!);
    } else {
      map.get(item.parentId)?.children.push(map.get(item.id)!);
    }
  }

  return roots;
};
