'use client';

import { useState } from 'react';
import type { PackingList as PackingListType } from '@/lib/types';
import Header from '@/components/common/header';
import TripForm from '@/components/packwise/trip-form';
import PackingList from '@/components/packwise/packing-list';

export default function Home() {
  const [packingList, setPackingList] = useState<PackingListType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [destination, setDestination] = useState('');

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-8 md:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="col-span-1 md:col-span-4 lg:col-span-3">
            <TripForm
              setPackingList={setPackingList}
              setIsLoading={setIsLoading}
              isLoading={isLoading}
              setDestination={setDestination}
            />
          </div>
          <div className="col-span-1 md:col-span-8 lg:col-span-9">
            <PackingList
              packingList={packingList}
              setPackingList={setPackingList}
              isLoading={isLoading}
              destination={destination}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
