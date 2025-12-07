export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  currentImage: GeneratedImage | null;
}

export enum AspectRatio {
  SQUARE = "1:1",
  PORTRAIT = "3:4",
  LANDSCAPE = "4:3",
  WIDE = "16:9"
}