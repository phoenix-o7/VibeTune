"use client";

import { MusicRecommendationOutput } from "@/ai/flows/generate-music-recommendations";
import { RecommendationCard } from "./recommendation-card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Music } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface RecommendationListProps {
  recommendations: MusicRecommendationOutput | null;
  isLoading: boolean;
  error: string | null;
}

export function RecommendationList({ recommendations, isLoading, error }: RecommendationListProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3 rounded-xl border border-border/30 bg-card/60 p-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
              </div>
              <Skeleton className="h-10 w-10 rounded-lg" />
            </div>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-1/4" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="border-destructive/50 bg-destructive/20 text-destructive-foreground">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Something went wrong</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!recommendations || recommendations.songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card/30 py-24 text-center">
        <Music className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No recommendations yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">Select your vibe above to get started.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold tracking-tight">Your Vibe:</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.songs.map((song, index) => (
          <RecommendationCard key={`${song.title}-${index}`} song={song} index={index} />
        ))}
      </div>
    </div>
  );
}
