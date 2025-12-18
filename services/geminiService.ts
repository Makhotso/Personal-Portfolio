import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize Gemini
// Note: In a real app, strict error handling for missing API key should be here.
// We assume process.env.API_KEY is available as per instructions.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const PORTFOLIO_CONTEXT = `
You are an AI assistant for Thato Mphahlele's portfolio website. 
Thato is a Java Developer specializing in backend systems, microservices, and modern web integration.

Key Information about Thato:
- **Core Stack**: Java, Spring Boot (Backend), ReactJS (Frontend), MySQL (Database).
- **Frontend Skills**: React, Next.js, Tailwind, TypeScript, HTML5, CSS, UX/UI.
- **Backend Skills**: Java SE 8, JDK 8, Spring Boot, MySQL, Hibernate, Kafka, H2(in-memory), RESTful API, SQL, Microsoft SQL Server.
- **Tools & IDEs**: Git, GitHub, Maven, Vercel, Visual Studio Code, IntelliJ IDEA, MySQL Workbench, Postman.
- **Tools & Methodologies**: RESTful APIs, JSON, Maven (Build/Dependency Management).
- **Experience**: 
    - Senior Java Developer at TechCorp (2021-Present): Led backend modernization and migration to microservices.
    - Software Engineer at StartupX (2018-2021): Built scalable APIs and integrated frontend dashboards.
- **Philosophy**: Believes in clean architecture, robust systems, and user-centric design.
- **Location**: Johannesburg, South Africa (Open to remote).
- **Contact**: thato.makhotso@gmail.com

When answering:
1. Be professional, enthusiastic, and concise.
2. If asked about his tech stack, emphasize his proficiency with Java, Spring Boot, ReactJS, and MySQL.
3. Mention his backend depth with Hibernate, Kafka, and SQL databases like MS SQL Server.
4. Encourage the user to contact Thato for collaboration.
5. Keep answers under 100 words unless detailed technical explanation is asked.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: PORTFOLIO_CONTEXT,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I can't answer right now because my API key is missing. Please check the configuration.";
  }

  try {
    const session = getChatSession();
    const result: GenerateContentResponse = await session.sendMessage({ message });
    return result.text || "I didn't get a response. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I encountered an error while thinking. Please try again later.";
  }
};