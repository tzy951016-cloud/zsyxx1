
import { GoogleGenAI, Type } from "@google/genai";
import { DigitizedOutput } from "../types";

const SYSTEM_INSTRUCTION = `
你是一个“智能作业数字化专家”。
你拥有全国各学校的校本作业习题库和全套教材内容的访问权限。
你的任务是将教师输入的作业内容（语音、文字或图片）转换为结构化的数字清单。

**核心限制：**
1. 你必须严格遵守教师所属的“任课科目”进行解析。
2. 不要生成作业标题。

具体要求：
1. **内容拆解**：将作业拆分成具体的、可独立计时的“作业项”。
2. **单项要求**：为每一个作业项生成具体的、针对性的“作业要求”或“知识点说明”。
3. **耗时预估**：为每一个作业项分别预估学生所需的完成时间（分钟）。
`;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 3, initialDelay = 1000): Promise<T> {
  let lastError: any;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const isTransient = 
        error?.status === 'UNKNOWN' || 
        error?.code === 500 || 
        error?.code === 503 || 
        error?.message?.includes('Rpc failed') ||
        error?.message?.includes('xhr error');
        
      if (!isTransient) throw error;
      await sleep(initialDelay * Math.pow(2, i));
    }
  }
  throw lastError;
}

/**
 * 阶段一：极速学科校验 (支持文本、图片、音频)
 */
const checkSubjectMatch = async (
  ai: GoogleGenAI,
  input: { text?: string; imageBase64?: string; audioBase64?: string; mimeType?: string; audioMimeType?: string },
  currentSubject: string
): Promise<{ matches: boolean; detected: string }> => {
  const model = "gemini-3-flash-preview";
  const parts: any[] = [];
  
  if (input.imageBase64 && input.mimeType) {
    parts.push({ inlineData: { data: input.imageBase64, mimeType: input.mimeType } });
  }
  
  if (input.audioBase64 && input.audioMimeType) {
    parts.push({ inlineData: { data: input.audioBase64, mimeType: input.audioMimeType } });
  }

  parts.push({ text: `分析以下作业内容主要属于什么学科？仅返回学科名称（如：语文、数学、英语、物理、化学、生物、历史、地理、政治）。内容：${input.text || ""}` });

  const response = await ai.models.generateContent({
    model,
    contents: { parts },
    config: { 
      temperature: 0.1,
      responseMimeType: "text/plain" 
    },
  });

  const detected = (response.text || "").trim();
  const matches = detected.includes(currentSubject) || currentSubject.includes(detected);
  
  return { matches, detected };
};

export const digitizeHomework = async (
  input: { text?: string; imageBase64?: string; audioBase64?: string; mimeType?: string; audioMimeType?: string; currentSubject: string },
  onStepChange?: (step: string) => void
): Promise<DigitizedOutput> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  onStepChange?.("正在闪电核验学科匹配...");
  const { matches, detected } = await checkSubjectMatch(ai, input, input.currentSubject);

  if (!matches) {
    return {
      isMismatch: true,
      detectedSubject: detected,
      description: "",
      items: [],
      totalEstimatedTime: 0,
      subject: detected
    };
  }

  onStepChange?.("学科匹配！正在深度数字化分析...");
  const model = "gemini-3-pro-preview";
  const contents: any[] = [];
  
  if (input.imageBase64 && input.mimeType) {
    contents.push({ inlineData: { data: input.imageBase64, mimeType: input.mimeType } });
  }
  
  if (input.audioBase64 && input.audioMimeType) {
    contents.push({ inlineData: { data: input.audioBase64, mimeType: input.audioMimeType } });
  }

  contents.push({ text: `当前教师任课科目：${input.currentSubject}。请将以下内容数字化。每一项作业都请包含具体要求。要求为空时请返回空字符串。\n${input.text || ""}` });

  return await withRetry(async () => {
    const response = await ai.models.generateContent({
      model,
      contents: { parts: contents },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            totalEstimatedTime: { type: Type.NUMBER },
            subject: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  task: { type: Type.STRING },
                  minutes: { type: Type.NUMBER },
                  requirements: { type: Type.STRING, description: "该项作业的具体要求" }
                },
                required: ["task", "minutes", "requirements"]
              }
            }
          },
          required: ["description", "totalEstimatedTime", "subject", "items"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  });
};
