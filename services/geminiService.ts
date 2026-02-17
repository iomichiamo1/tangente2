
import { GoogleGenAI } from "@google/genai";

// Use process.env.API_KEY directly for initialization.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCreativeBonus = async (promptType: 'poesia' | 'analogia' | 'storia') => {
  const prompts = {
    poesia: "Scrivi una breve poesia in rima che spieghi in modo creativo le formule di addizione della tangente (tan(a+b)). Usa metafore matematiche.",
    analogia: "Crea un'analogia bizzarra e divertente per ricordare la formula della tangente di una somma (tan(a)+tan(b))/(1-tan(a)tan(b)). Ad esempio, pensa a una festa o a un viaggio.",
    storia: "Inventa una brevissima storia fantasy dove i protagonisti sono gli angoli Alfa e Beta che devono unirsi usando il 'ponte della Tangente'."
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompts[promptType],
      config: {
        temperature: 0.9,
        topP: 0.95,
      }
    });
    // Access response text property directly.
    return response.text || "Ops, l'ispirazione è svanita. Riprova!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "L'universo matematico è momentaneamente instabile. Controlla la tua connessione.";
  }
};