import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function PackingListSkeleton() {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <Skeleton className="h-8 w-3/5" />
      </CardHeader>
      <CardContent className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <Skeleton className="mb-4 h-6 w-2/5" />
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-5 w-4/5" />
              </div>
              <div className="flex items-center space-x-3">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-5 w-3/5" />
              </div>
              <div className="flex items-center space-x-3">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-5 w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
