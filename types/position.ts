export type Position = {
  id: string;
  name: string;
  parentId?: string | null;
  status?: "active" | "inactive";
  description?: string;
  children?: Position[];
};
