
import { GoogleGenAI } from "@google/genai";
import { InfographicStyle, InfographicCategory, AspectRatio, ImageSize } from "../types";

/**
 * Senior Master Artist Infographic Prompt Engine
 * Uses advanced design heuristics and category-specific logic.
 */
function constructInfographicPrompt(
  userPrompt: string, 
  style: InfographicStyle, 
  category: InfographicCategory,
  hasLogo: boolean,
  primaryColor: string,
  secondaryColor: string,
  accentColor: string,
  ctaText?: string,
  url?: string,
  contactInfo?: string
): string {
  const categoryDirectives: Record<string, string> = {
    [InfographicCategory.DATA_STATS]: "Focus on complex data visualization. Use professional bar charts, donut charts, and statistical callouts. Every number should be visually distinct and paired with a concise label.",
    [InfographicCategory.PROCESS_HOW_TO]: "Focus on sequential flow. Use clear numbering (1, 2, 3...) and connecting lines or arrows to guide the reader through a step-by-step journey.",
    [InfographicCategory.COMPARISON]: "Focus on a side-by-side or split layout. Clearly contrast two or more concepts using comparative icons, checkmarks/crosses, and balanced columns.",
    [InfographicCategory.TIMELINE]: "Focus on a vertical or horizontal axis. Use dates or milestones as the primary anchors, with connected nodes showing historical or future progression.",
    [InfographicCategory.GENERAL]: "A balanced, modular layout suitable for general information sharing."
  };

  const styleDirectives: Record<string, string> = {
    [InfographicStyle.MODERN]: "Glassmorphism, soft gradients, rounded UI elements, and a clean sans-serif stack.",
    [InfographicStyle.CORPORATE]: "Authoritative grid lines, sharp edges, high-contrast typography, and a trustworthy professional color balance.",
    [InfographicStyle.PLAYFUL]: "Hand-drawn accents, vibrant organic shapes, whimsical icons, and approachable rounded typefaces.",
    [InfographicStyle.TECH]: "Dark mode dominance, neon accents, circuit-like dividers, and monospaced auxiliary text.",
    [InfographicStyle.MINIMAL]: "Extreme whitespace, duotone palette (mostly neutrals with one sharp accent), and Swiss-design precision.",
    [InfographicStyle.VINTAGE]: "Textured paper backgrounds, muted/sepia tones, classical serif type, and etched illustration styles.",
    [InfographicStyle.ILLUSTRATIVE]: "Hero-style character illustrations that physically interact with the data points and text blocks."
  };

  const brandSystem = `
  BRANDING & COLOR SYSTEM:
  - PRIMARY: ${primaryColor} (Headers, major containers, primary icons)
  - SECONDARY: ${secondaryColor} (Sub-headers, body text, subtle borders)
  - ACCENT: ${accentColor} (CTAs, critical data highlights, focal points)
  - Logo: ${hasLogo ? 'INTEGRATE ATTACHED LOGO professionally (header or footer).' : 'DO NOT add any fake logos.'}
  `;

  const conversionSystem = `
  CONVERSION MODULES (MANDATORY):
  ${ctaText ? `- CTA BUTTON: Create a high-contrast button or block with the text: "${ctaText}".` : ''}
  ${url ? `- WEBSITE: Display the URL: "${url}" in the footer area.` : ''}
  ${contactInfo ? `- CONTACT: Clearly display contact details: "${contactInfo}".` : ''}
  `;

  return `ACT AS A SENIOR MASTER INFOGRAPHIC ARTIST & INFORMATION DESIGNER.
  
  CORE MISSION: Transform the following prompt into a production-ready, high-impact infographic: "${userPrompt}".
  
  STRATEGIC CATEGORY: ${categoryDirectives[category]}
  VISUAL STYLE: ${styleDirectives[style]}
  
  ${brandSystem}
  
  DESIGN CONSTRAINTS:
  1. No 'Lorem Ipsum'. All text must be derived from the user's data or relevant to the topic.
  2. Maintain a 12-column grid and a logical visual path.
  3. All icons must be from the same professional icon set.
  4. Typography must be legible and hierarchically sound.
  
  ${conversionSystem}
  
  Output a single, cohesive, high-resolution infographic.`;
}

export async function generateInfographicImage(
  prompt: string, 
  style: InfographicStyle, 
  category: InfographicCategory,
  aspectRatio: AspectRatio = '9:16',
  imageSize: ImageSize = '2K',
  existingImageBase64?: string,
  logoBase64?: string,
  primaryColor: string = '#0F172A',
  secondaryColor: string = '#64748B',
  accentColor: string = '#3B82F6',
  ctaText?: string,
  url?: string,
  contactInfo?: string,
  modelName: string = 'gemini-3-pro-image-preview'
): Promise<{ base64: string, text?: string }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const finalPrompt = constructInfographicPrompt(
    prompt, 
    style, 
    category,
    !!logoBase64, 
    primaryColor, 
    secondaryColor, 
    accentColor,
    ctaText,
    url,
    contactInfo
  );

  const parts: any[] = [{ text: finalPrompt }];
  
  if (existingImageBase64) {
    parts.push({
      inlineData: {
        data: existingImageBase64,
        mimeType: 'image/png'
      }
    });
    parts[0].text = `REFINE THIS DESIGN. 
    INSTRUCTION: ${prompt}
    Keep the core layout but improve the ${category} and ${style} elements.
    Maintain Colors: ${primaryColor}, ${secondaryColor}, ${accentColor}.
    Ensure CTA/Contact info is updated if provided.`;
  } else if (logoBase64) {
    parts.push({
      inlineData: {
        data: logoBase64,
        mimeType: 'image/png'
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize
        }
      },
    });

    let base64 = '';
    let text = '';

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        base64 = part.inlineData.data;
      } else if (part.text) {
        text += part.text;
      }
    }

    if (!base64) throw new Error("Artist pipeline failed to render image.");

    return { base64, text };
  } catch (error: any) {
    console.error("Master Artist Engine Error:", error);
    throw error;
  }
}
