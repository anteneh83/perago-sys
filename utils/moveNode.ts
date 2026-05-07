import { Position } from "@/types/position";

export const moveNode = (
  items: Position[],
  fromId: string,
  toId: string,
): Position[] => {
  return items.map((item) => {
    if (item.id === fromId) {
      return { ...item, parentId: toId };
    }
    return item;
  });
};
