'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getWeatherSuggestionsAction } from '@/lib/actions';
import type { PackingList } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface WeatherSuggestionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentList: PackingList;
  setPackingList: (list: PackingList) => void;
  destination: string;
}

export function WeatherSuggestionDialog({
  open,
  onOpenChange,
  currentList,
  setPackingList,
  destination,
}: WeatherSuggestionDialogProps) {
  const [isLoading, setIsLoading] = React.useState(false);
  const [suggestedList, setSuggestedList] = React.useState<PackingList | null>(null);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setSuggestedList(null);
    const result = await getWeatherSuggestionsAction(currentList, destination);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error getting suggestions',
        description: result.error,
      });
    } else {
      setSuggestedList(result.data || null);
    }
    setIsLoading(false);
  };

  const handleApplySuggestions = () => {
    if (suggestedList) {
      setPackingList(suggestedList);
      toast({ title: 'Suggestions applied!', description: 'Your packing list has been updated.' });
    }
    onOpenChange(false);
  };
  
  React.useEffect(() => {
    if(open) {
      handleGetSuggestions();
    } else {
      setSuggestedList(null);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Weather-Based Suggestions</DialogTitle>
          <DialogDescription>
            Let AI refine your packing list based on the weather forecast for {destination}.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : suggestedList ? (
             <Alert>
                <AlertTitle className="font-headline">Suggested List</AlertTitle>
                <AlertDescription className="max-h-64 overflow-y-auto mt-2 pr-4">
                  This is a preview of the suggested packing list. You can apply these changes to your current list.
                  <ul className="mt-2 space-y-1 text-sm">
                    {suggestedList.map(cat => (
                        <li key={cat.id}>
                            <strong className="font-semibold">{cat.name}</strong>
                            <ul className="list-disc pl-5">
                                {cat.items.map(item => <li key={item.id}>{item.name} (x{item.quantity})</li>)}
                            </ul>
                        </li>
                    ))}
                  </ul>
                </AlertDescription>
            </Alert>
          ) : (
            <div className="text-center text-muted-foreground h-40 flex items-center justify-center">
              Could not load suggestions.
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleApplySuggestions} disabled={isLoading || !suggestedList}>
            Apply Suggestions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
