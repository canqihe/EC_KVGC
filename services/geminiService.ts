import { GoogleGenAI, Type } from "@google/genai";
import { ProductAnalysis, StyleOption, TypographyOption } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeProductImage = async (base64Image: string, mimeType: string): Promise<ProductAnalysis> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    你是一个专业的电商视觉分析师。请仔细分析上传的产品图片，并提取以下信息返回JSON格式：
    1. 品牌名称 (中文和英文)
    2. 产品类型 (大类-具体产品)
    3. 规格 (尺寸/重量等)
    4. 核心卖点 (从包装文字提取，至少3个)
    5. 配色方案 (主色调和辅助色，包含颜色名称和预估Hex值)
    6. 设计风格 (极简/可爱/科技等)
    7. 目标受众
    8. 品牌调性
    9. 包装亮点
    
    必须严格按照定义的JSON Schema返回。
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { inlineData: { mimeType, data: base64Image } },
          { text: "请分析这张产品图片。" }
        ]
      },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brandName: {
              type: Type.OBJECT,
              properties: {
                chinese: { type: Type.STRING },
                english: { type: Type.STRING }
              }
            },
            productType: { type: Type.STRING },
            specs: { type: Type.STRING },
            sellingPoints: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            colors: {
              type: Type.OBJECT,
              properties: {
                main: { type: Type.ARRAY, items: { type: Type.STRING } },
                auxiliary: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            designStyle: { type: Type.STRING },
            targetAudience: { type: Type.STRING },
            brandTone: { type: Type.STRING },
            packagingHighlights: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as ProductAnalysis;
    }
    throw new Error("No response text from Gemini");
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

export const generateCampaignPrompts = async (
  analysis: ProductAnalysis,
  visualStyle: StyleOption,
  typoStyle: TypographyOption,
  base64Image: string
): Promise<string> => {
  const model = "gemini-3-flash-preview";

  const promptText = `
    # 任务：生成电商KV视觉系统提示词
    
    ## 输入信息
    **产品分析报告**：
    ${JSON.stringify(analysis, null, 2)}
    
    **视觉风格**：${visualStyle.name}
    **文字排版**：${typoStyle.name}

    ## 核心要求
    请根据上述信息，生成一套完整的电商KV提示词系统（共10张海报方案）。
    
    **结构要求**：
    1. **【识别报告】**：总结上述产品分析。
    2. **【海报生成】**：生成 海报01 到 海报10 的方案。
       - 海报01: 主KV视觉 (Hero Shot)
       - 海报02: 生活场景 (Lifestyle)
       - 海报03: 工艺/概念 (Concept)
       - 海报04-07: 细节特写 (Details)
       - 海报08: 品牌故事 (Brand Story)
       - 海报09: 规格表 (Specs)
       - 海报10: 使用指南 (Usage)

    ## 格式严格要求 (每张海报)
    **重要：在每一张海报内容之前，必须添加分割线: "---POSTER_START---"**
    
    每张海报方案必须包含：
    1. **方案名称**: 例如 "## 海报01: 核心产品主KV"
    2. **画面描述 (中文)**: 800字左右。极致详细地描述：构图方式、光影角度、产品材质表现、背景环境元素、色彩搭配、景深效果。**不要生成英文Prompt**。
    3. **排版逻辑**: 文字位置、Slogan建议、字号对比。
    4. **负面词 (Negative Prompts)**: 25个左右的英文关键词。
    
    ## 绘图指令增强
    - 强调 "Strictly restore the shape, logo, and colors of the product in the reference image"。
    - 确保所有描述符合【${visualStyle.name}】的调性。
    
    请直接输出Markdown内容。
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
           { inlineData: { mimeType: "image/jpeg", data: base64Image } },
           { text: promptText }
        ]
      },
      config: { temperature: 0.8 }
    });

    return response.text || "生成失败";
  } catch (error) {
    console.error("Prompt generation failed:", error);
    throw error;
  }
};

export const generateSpecificImage = async (
  promptSection: string,
  base64Image: string
): Promise<string> => {
  const model = "gemini-2.5-flash-image";

  const prompt = `
    You are a professional commercial photographer and AI artist. 
    I will provide you with a Chinese visual description and English Negative Prompts.
    
    **CHINESE VISUAL SPECIFICATION**:
    ${promptSection}
    
    **CRITICAL EXECUTION RULES**:
    1. **PRODUCT FIDELITY**: The product must look IDENTICAL to the reference image. Do not hallucinate the packaging or logo.
    2. **UNDERSTAND CHINESE**: Translate the nuances of the Chinese description (lighting, texture, composition) into the visual output.
    3. **PHOTOREALISM**: Create a high-end commercial photo. 4K, ray-tracing, professional studio lighting.
    4. **NO TEXT OVERLAYS**: Focus ONLY on the visual scene and product. DO NOT include any marketing text or headlines.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const candidate of response.candidates || []) {
      for (const part of candidate.content?.parts || []) {
        if (part.inlineData && part.inlineData.data) {
          return part.inlineData.data;
        }
      }
    }
    throw new Error("模型未返回图像数据");
  } catch (error) {
    console.error("Image generation failed:", error);
    throw error;
  }
};