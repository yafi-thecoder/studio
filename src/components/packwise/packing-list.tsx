'use client';

import * as React from 'react';
import Image from 'next/image';
import type { PackingList, PackingItem, PackingCategory } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PackingListSkeleton from './packing-list-skeleton';
import PackingListCategory from './packing-list-category';
import { Accordion } from '@/components/ui/accordion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { stringifyPackingList } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Copy, Wind } from 'lucide-react';
import { WeatherSuggestionDialog } from './weather-suggestion-dialog';

type PackingListProps = {
  packingList: PackingList | null;
  setPackingList: React.Dispatch<React.SetStateAction<PackingList | null>>;
  isLoading: boolean;
};

export default function PackingList({ packingList, setPackingList, isLoading }: PackingListProps) {
  const { toast } = useToast();
  const [draggedItem, setDraggedItem] = React.useState<{ categoryId: string; item: PackingItem } | null>(null);
  const [showWeatherDialog, setShowWeatherDialog] = React.useState(false);

  const heroImage = PlaceHolderImages.find(img => img.id === 'packwise-hero');

  const handleDragStart = (item: PackingItem, categoryId: string) => {
    setDraggedItem({ item, categoryId });
  };

  const handleDrop = (targetCategoryId: string, targetItemId?: string) => {
    if (!draggedItem || !packingList) return;

    const { item: sourceItem, categoryId: sourceCategoryId } = draggedItem;

    // Create a deep copy to avoid direct state mutation
    let newList = JSON.parse(JSON.stringify(packingList)) as PackingList;

    const sourceCategory = newList.find(c => c.id === sourceCategoryId);
    const targetCategory = newList.find(c => c.id === targetCategoryId);

    if (!sourceCategory || !targetCategory) return;

    // Remove item from source category
    const itemIndex = sourceCategory.items.findIndex(i => i.id === sourceItem.id);
    sourceCategory.items.splice(itemIndex, 1);

    // Add item to target category
    if (targetItemId) {
      const targetIndex = targetCategory.items.findIndex(i => i.id === targetItemId);
      targetCategory.items.splice(targetIndex, 0, sourceItem);
    } else {
      targetCategory.items.push(sourceItem);
    }

    setPackingList(newList.filter(c => c.items.length > 0));
    setDraggedItem(null);
  };
  
  const handleCopy = () => {
    if (!packingList) return;
    const listString = stringifyPackingList(packingList);
    navigator.clipboard.writeText(listString);
    toast({
      title: 'Copied to clipboard!',
      description: 'Your packing list is ready to be shared.',
    });
  };

  if (isLoading) {
    return <PackingListSkeleton />;
  }

  if (!packingList || packingList.length === 0) {
    return (
      <Card className="shadow-md flex items-center justify-center h-full min-h-[60vh] text-center">
        <CardContent className="pt-6">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={400}
              height={300}
              className="mx-auto rounded-lg mb-6"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <h2 className="text-2xl font-headline font-semibold text-gray-700">Ready for an Adventure?</h2>
          <p className="mt-2 text-muted-foreground">
            Fill out your trip details to generate a personalized packing list.
          </p>
        </CardContent>
      </Card>
    );
  }

  const destination = document.querySelector<HTMLInputElement>('input[name="destination"]')?.value || 'your destination';

  return (
    <>
      <Card className="shadow-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-headline text-3xl">Your Packing List</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowWeatherDialog(true)}>
              <Wind className="mr-2" />
              Weather-Based Suggestions
            </Button>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              <Copy className="mr-2" />
              Share
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" defaultValue={packingList.map(c => c.id)} className="w-full">
            {packingList.map((category) => (
              <PackingListCategory
                key={category.id}
                category={category}
                setPackingList={setPackingList}
                onDragStart={handleDragStart}
                onDrop={handleDrop}
                isDragging={!!draggedItem}
              />
            ))}
          </Accordion>
        </CardContent>
      </Card>
      <WeatherSuggestionDialog
        open={showWeatherDialog}
        onOpenChange={setShowWeatherDialog}
        currentList={packingList}
        setPackingList={setPackingList}
        destination={destination}
      />
    </>
  );
}
