
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const POLLING_INTERVAL_MS = 10000; // 10 seconds
const MAX_POLLING_ATTEMPTS = 30; // 5 minutes max

export const generateVideo = async (
  prompt: string,
  imageBase64: string | null,
  mimeType: string | null
): Promise<string> => {
  const model = 'veo-2.0-generate-001';

  const requestPayload: any = {
    model,
    prompt,
    config: {
      numberOfVideos: 1,
    },
  };

  if (imageBase64 && mimeType) {
    requestPayload.image = {
      imageBytes: imageBase64,
      mimeType: mimeType,
    };
  }

  try {
    let operation = await ai.models.generateVideos(requestPayload);

    let attempts = 0;
    while (!operation.done && attempts < MAX_POLLING_ATTEMPTS) {
      await new Promise(resolve => setTimeout(resolve, POLLING_INTERVAL_MS));
      operation = await ai.operations.getVideosOperation({ operation });
      attempts++;
    }

    if (!operation.done) {
      throw new Error("Video generation timed out after 5 minutes.");
    }
    
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
      throw new Error("Video generation succeeded, but no download link was found.");
    }

    const videoResponse = await fetch(`${downloadLink}&key=${API_KEY}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to download video: ${videoResponse.statusText}`);
    }
    const videoBlob = await videoResponse.blob();
    const videoUrl = URL.createObjectURL(videoBlob);
    
    return videoUrl;

  } catch (error) {
    console.error("Error in generateVideo service:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate video: ${error.message}`);
    }
    throw new Error("An unexpected error occurred during video generation.");
  }
};
