  export async function analyzeErrorWithAI(error) {
    
  const prompt = `
你是一个资深前端工程师。
请分析以下错误并提供修复建议：
---
错误信息：${error.message}
堆栈：${error.stack || "无"}
---
请简洁输出：
1. 错误原因
2. 修复建议
`;

  try {
    const res = await fetch("/deepseek/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.REACT_APP_AI_KEY}`,
      },
   body: JSON.stringify({
    model: "deepseek-v3",
    messages: [          { role: "system", content: "你是一个资深前端工程师。" },
{ role: "user", content:prompt }],
  }),
    });

    const data = await res.json();
    console.log(data, "sssss");
    
    return data.choices?.[0]?.message?.content?.trim();
  } catch (err) {
    console.error("AI 分析失败:", err);
    return "AI 分析失败";
  }
}