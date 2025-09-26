import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { PackingList, PackingCategory, PackingItem } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parsePackingList(listString: string): PackingList {
  const categories: PackingList = [];
  let currentCategory: PackingCategory | null = null;

  const lines = listString.split('\n').filter(line => line.trim() !== '');

  lines.forEach((line, index) => {
    const categoryMatch = line.match(/^###\s*(.*)/);
    if (categoryMatch) {
      const categoryName = categoryMatch[1].trim();
      currentCategory = { id: `cat-${index}`, name: categoryName, items: [] };
      categories.push(currentCategory);
      return;
    }

    const itemMatch = line.match(/^-\s*(.*)/);
    if (itemMatch && currentCategory) {
      let itemName = itemMatch[1].trim();
      let quantity = 1;
      let notes = '';

      const quantityMatch = itemName.match(/(.*)\s+\((\d+)\)$/);
      if (quantityMatch) {
        itemName = quantityMatch[1].trim();
        quantity = parseInt(quantityMatch[2], 10);
      }
      
      const notesMatch = itemName.match(/(.*)\s+\[(.*)\]$/);
      if (notesMatch) {
          itemName = notesMatch[1].trim();
          notes = notesMatch[2].trim();
      }

      const item: PackingItem = {
        id: `item-${index}`,
        name: itemName,
        quantity: quantity,
        notes,
        packed: false,
      };
      currentCategory.items.push(item);
    }
  });

  return categories;
}

export function stringifyPackingList(packingList: PackingList): string {
  let listString = "Here's your packing list:\n\n";

  packingList.forEach(category => {
    listString += `*${category.name}*\n`;
    category.items.forEach(item => {
      listString += `- ${item.name} (x${item.quantity})${item.notes ? ` - ${item.notes}`: ''}\n`;
    });
    listString += '\n';
  });

  return listString;
}
