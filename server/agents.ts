import { openai } from "./replit_integrations/image/client"; // Reuse the client
import type { Project } from "@shared/schema";

// Agent 1: Architectural Concept Agent
export async function generateConcept(project: Project) {
  const prompt = `
    You are an expert architectural concept generator. 
    Project: ${project.name}
    Building Type: ${project.buildingType}
    Location: ${project.location}
    Area: ${project.totalArea}
    Constraints: ${project.constraints || "None"}
    Inspiration: ${project.inspiration || "None"}

    Generate a cohesive architectural concept.
    Output JSON with keys:
    - conceptNarrative: Main design idea and narrative (2-3 paragraphs).
    - designPhilosophy: Core philosophy driving the design.
    - spatialLayout: Description of spatial organization logic.
    - massingStrategy: Strategy for form and massing.
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-5.1",
    messages: [{ role: "system", content: "You are an AI architect." }, { role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  return JSON.parse(response.choices[0].message.content || "{}");
}

// Agent 2: Environmental Design Agent
export async function generateSustainability(project: Project, conceptData: any) {
  const prompt = `
    You are an expert sustainable design consultant.
    Location: ${project.location}
    Building Type: ${project.buildingType}
    Concept: ${conceptData.conceptNarrative}
    Massing: ${conceptData.massingStrategy}

    Generate climate-based design responses.
    Output JSON with key:
    - sustainabilityResponse: A detailed bulleted list of strategies covering orientation, shading, passive design, and materials. Use markdown bullet points.
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-5.1",
    messages: [{ role: "system", content: "You are a sustainability expert." }, { role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  return JSON.parse(response.choices[0].message.content || "{}");
}

// Agent 3: Prompt Engineering Agent
export async function generatePrompts(project: Project, conceptData: any, sustainabilityData: any) {
  const prompt = `
    You are an expert AI prompt engineer for architecture (Midjourney/DALL-E style).
    Project: ${project.name}
    Type: ${project.buildingType}
    Location: ${project.location}
    Concept: ${conceptData.conceptNarrative}
    Sustainability: ${sustainabilityData.sustainabilityResponse}

    Generate 4 distinct, high-quality visualization prompts.
    1. Exterior Eye-Level (Hero Shot) - Photorealistic architectural visualization.
    2. Urban Morphology/Massing Study - High-contrast diagrams showing form, grain, and context.
    3. Conceptual Hand-Drawn Sketch - Loose, artistic charcoal or ink architectural sketches on vellum.
    4. Detail/Materiality Shot - Close-up focus on texture, light, and joints.

    Output JSON with key:
    - imagePrompts: Array of 4 strings.
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-5.1",
    messages: [{ role: "system", content: "You are an expert visualization specialist." }, { role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  return JSON.parse(response.choices[0].message.content || "{}");
}
