'use client';

import * as React from 'react';
import type { PackingItem } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

type PackingListItemProps = {
  item: PackingItem;
  categoryId: string;
  onToggle: (itemId: string, packed: boolean) => void;
  onDragStart: (item: PackingItem, categoryId: string) => void;
  onDrop: (targetCategoryId: string, targetItemId: string) => void;
  isDragging: boolean;
};

export default function PackingListItem({ item, categoryId, onToggle, onDragStart, onDrop, isDragging }: PackingListItemProps) {
  const [isDragOver, setIsDragOver] = React.useState(false);
  
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    onDragStart(item, categoryId);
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
    e.stopPropagation(); // prevent parent drop handler
    setIsDragOver(false);
    onDrop(categoryId, item.id);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex items-center gap-3 rounded-lg p-2 bg-card transition-all duration-150 ease-in-out cursor-grab",
        isDragging && "opacity-50",
        isDragOver && "bg-secondary ring-2 ring-primary"
      )}
    >
      <GripVertical className="h-5 w-5 text-muted-foreground" />
      <Checkbox
        id={item.id}
        checked={item.packed}
        onCheckedChange={(checked) => onToggle(item.id, !!checked)}
      />
      <Label htmlFor={item.id} className="flex-1 text-base cursor-pointer">
        {item.name}
      </Label>
      <div className="text-sm font-medium text-muted-foreground bg-secondary rounded-md px-2 py-1">
        x{item.quantity}
      </div>
      {item.notes && (
        <div className="text-xs text-muted-foreground italic">
          ({item.notes})
        </div>
      )}
    </div>
  );
}
