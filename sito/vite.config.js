import { GoogleGenAI, SchemaType } from "@google/genai";

// Recupera la chiave dalle variabili d'ambiente (Vite usa import.meta.env)
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let client = null;
if (API_KEY) {
  client = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("VITE_GEMINI_API_KEY mancante. Il gioco non funzionerà finché non verrà impostata.");
}

const gameSchema = {
  type: SchemaType.OBJECT,
  properties: {
    narrative: { type: SchemaType.STRING, description: "La parte narrativa della storia. Descrivi l'ambiente, le azioni e le conseguenze." },
    stats: {
      type: SchemaType.OBJECT,
      properties: {
        hp: { type: SchemaType.INTEGER, description: "Punti vita attuali." },
        maxHp: { type: SchemaType.INTEGER, description: "Punti vita massimi." },
        level: { type: SchemaType.INTEGER, description: "Livello attuale." },
        inventory: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING }, description: "Inventario." },
        location: { type: SchemaType.STRING, description: "Luogo attuale." },
        class: { type: SchemaType.STRING, description: "Classe del personaggio." }
      },
      required: ["hp", "maxHp", "level", "inventory", "location", "class"]
    },
    isGameOver: { type: SchemaType.BOOLEAN, description: "True se HP <= 0 o fallimento critico." },
    gameOverReason: { type: SchemaType.STRING },
    isVictory: { type: SchemaType.BOOLEAN, description: "True se obiettivo raggiunto." },
    victoryReason: { type: SchemaType.STRING }
  },
  required: ["narrative", "stats", "isGameOver", "isVictory"]
};

let chatSession = null;

// Funzione helper per generare immagini
const generateImage = async (prompt) => {
  try {
    const safePrompt = `${prompt.split(".")[0].substring(0, 100).replace(/[^a-zA-Z0-9 ]/g, " ").trim()} fantasy rpg digital art cinematic lighting high resolution`;
    const seed = Math.floor(Math.random() * 999999);
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(safePrompt)}?width=1024&height=768&seed=${seed}&nologo=true&model=flux&enhance=false`;
  } catch (e) {
    console.error("Errore generazione immagine:", e);
    return null;
  }
};

export const initGame = async (theme) => {
  if (!client) throw new Error("API Key mancante");

  chatSession = client.chats.create({
    model: "gemini-1.5-flash", 
    config: {
      systemInstruction: `
        Sei un Game Master esperto di un Gioco di Ruolo testuale.
        Il tuo compito è condurre un'avventura interattiva.
        
        Regole:
        1. Rispondi SEMPRE E SOLO seguendo lo schema JSON fornito.
        2. La lingua del gioco è l'ITALIANO.
        3. Inizia creando un personaggio adatto al tema.
        4. Se gli HP scendono a 0, 'isGameOver' deve essere true.
        5. Sii descrittivo ma conciso.
      `,
      responseMimeType: "application/json",
      responseSchema: gameSchema
    }
  });

  try {
    const prompt = `Inizia una nuova avventura basata su questo tema: "${theme}". Introduci il mondo e il personaggio.`;
    const response = await chatSession.sendMessage({ message: prompt });
    const text = response.text();
    if (!text) throw new Error("No response from AI");
    
    const data = JSON.parse(text);
    data.imageUrl = await generateImage(data.narrative);
    return data;
  } catch (error) {
    console.error("Error initializing game:", error);
    throw error;
  }
};

export const sendAction = async (action) => {
  if (!chatSession) throw new Error("Session not initialized");
  try {
    const response = await chatSession.sendMessage({ message: action });
    const text = response.text();
    if (!text) throw new Error("No response from AI");
    
    const data = JSON.parse(text);
    data.imageUrl = await generateImage(data.narrative);
    return data;
  } catch (error) {
    console.error("Error sending action:", error);
    throw error;
  }
};