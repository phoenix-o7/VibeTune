"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MusicRecommendationOutput } from "@/ai/flows/generate-music-recommendations";
import { Music2 } from "lucide-react";

type Song = MusicRecommendationOutput["songs"][0];

interface RecommendationCardProps {
  song: Song;
  index: number;
}

export function RecommendationCard({ song, index }: RecommendationCardProps) {
  return (
    <Card
      className="animate-fade-in-up flex h-full transform-gpu flex-col border-border bg-background/50 opacity-0 shadow-lg backdrop-blur-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-primary/20 hover:shadow-lg"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl font-bold">{song.title}</CardTitle>
            <CardDescription className="text-base text-muted-foreground">{song.artist}</CardDescription>
          </div>
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
             <Music2 className="h-5 w-5" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-grow flex-col justify-end gap-4">
        <blockquote className="border-l-2 border-primary pl-4 text-sm italic text-foreground/80">
          {song.explanation}
        </blockquote>
        <p className="text-sm text-muted-foreground">{song.releaseYear}</p>
      </CardContent>
    </Card>
  );
}
