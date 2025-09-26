export type PackingItem = {
  id: string;
  name: string;
  quantity: number;
  notes?: string;
  packed: boolean;
};

export type PackingCategory = {
  id:string;
  name: string;
  items: PackingItem[];
};

export type PackingList = PackingCategory[];
