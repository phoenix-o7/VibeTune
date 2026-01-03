"use client";

import { useState, useEffect } from "react";
import { RecommendationForm, type FormData } from "./recommendation-form";
import { RecommendationList } from "./recommendation-list";
import { generateMusicRecommendations, type MusicRecommendationOutput } from "@/ai/flows/generate-music-recommendations";
import { useToast } from "@/hooks/use-toast";

export function VibeTuneClient() {
  const [recommendations, setRecommendations] = useState<MusicRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const handleGetRecommendations = async (data: FormData) => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const result = await generateMusicRecommendations(data);
      if (result.songs && result.songs.length > 0) {
        setRecommendations(result);
      } else {
        setError("Couldn't find any songs matching your vibe. Try different options!");
      }
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`An unexpected error occurred. Please try again later. Details: ${errorMessage}`);
      toast({
        variant: "destructive",
        title: "Error Generating Recommendations",
        description: "There was a problem getting your music vibes. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="mt-8 w-full max-w-4xl">
      <RecommendationForm
        onSubmit={handleGetRecommendations}
        isLoading={isLoading}
      />
      <div className="mt-12">
        <RecommendationList
          recommendations={recommendations}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  );
}
