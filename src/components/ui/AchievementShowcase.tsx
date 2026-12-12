import type { AchievementPhoto } from "@/types/portfolio";
import { PhotoCarousel } from "./PhotoCarousel";

export function AchievementShowcase({ photos }: { photos: AchievementPhoto[] }) {
  return (
    <PhotoCarousel
      photos={photos.map(({ id, competition, caption, image }) => ({
        id,
        title: competition,
        caption,
        image,
      }))}
      label="Photos from competitions"
    />
  );
}
