'use client';

import * as React from 'react';
import type { PackingCategory, PackingItem, PackingList } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import PackingListItem from './packing-list-item';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Shirt, Bath, Laptop, FileText, PlusCircle, Sprout } from 'lucide-react';

type PackingListCategoryProps = {
  category: PackingCategory;
  setPackingList: React.Dispatch<React.SetStateAction<PackingList | null>>;
  onDragStart: (item: PackingItem, categoryId: string) => void;
  onDrop: (targetCategoryId: string, targetItemId?: string) => void;
  isDragging: boolean;
};

const categoryIcons: { [key: string]: React.ReactNode } = {
  clothing: <Shirt />,
  toiletries: <Bath />,
  electronics: <Laptop />,
  documents: <FileText />,
  miscellaneous: <Sprout />,
  default: <PlusCircle />,
};

const getCategoryIcon = (categoryName: string) => {
  const name = categoryName.toLowerCase();
  for (const key in categoryIcons) {
    if (name.includes(key)) {
      return categoryIcons[key];
    }
  }
  return categoryIcons.default;
};

export default function PackingListCategory({ category, setPackingList, onDragStart, onDrop, isDragging }: PackingListCategoryProps) {
  const [isDragOver, setIsDragOver] = React.useState(false);

  const handleItemToggle = (itemId: string, packed: boolean) => {
    setPackingList(prevList => {
      if (!prevList) return null;
      return prevList.map(cat => {
        if (cat.id === category.id) {
          return {
            ...cat,
            items: cat.items.map(it => it.id === itemId ? { ...it, packed } : it),
          };
        }
        return cat;
      });
    });
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(category.id);
  };

  const packedCount = category.items.filter(item => item.packed).length;
  const totalCount = category.items.length;

  return (
    <AccordionItem value={category.id}>
      <AccordionTrigger className="text-xl font-headline hover:no-underline">
        <div className="flex items-center gap-3">
          <span className="text-primary">{getCategoryIcon(category.name)}</span>
          {category.name}
          <Badge variant="secondary" className="font-sans">
            {packedCount}/{totalCount}
          </Badge>
        </div>
      </AccordionTrigger>
      <AccordionContent
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn("space-y-2 rounded-md border-2 border-transparent p-2", isDragOver && isDragging && "border-dashed border-primary bg-secondary/50")}
      >
        {category.items.map((item) => (
          <PackingListItem
            key={item.id}
            item={item}
            categoryId={category.id}
            onToggle={handleItemToggle}
            onDragStart={onDragStart}
            onDrop={onDrop}
            isDragging={isDragging}
          />
        ))}
        {category.items.length === 0 && (
             <div className="text-center text-muted-foreground p-4">
                Drag items here to add them to this category.
             </div>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}
