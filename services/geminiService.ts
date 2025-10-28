
import { GoogleGenAI, Modality } from "@google/genai";
import type { FilePart } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const editImageWithGemini = async (imagePart: FilePart, prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: imagePart.inlineData.data,
                            mimeType: imagePart.inlineData.mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        // Find the image part in the response
        const imageResponsePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

        if (imageResponsePart && imageResponsePart.inlineData) {
            return imageResponsePart.inlineData.data;
        } else {
            // Check for safety ratings or other reasons for no image
            const safetyRatings = response.candidates?.[0]?.safetyRatings;
            if (safetyRatings?.some(rating => rating.probability !== 'NEGLIGIBLE')) {
                throw new Error('The request was blocked due to safety concerns. Please modify your prompt or image.');
            }
            throw new Error('No image was generated. Please try a different prompt.');
        }

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        throw new Error('Failed to edit image with Gemini API.');
    }
};
