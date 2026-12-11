export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "https://seeratellahi122-coder.github.io",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    const json = (data, status = 200) =>
      Response.json(data, { status, headers: cors });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method !== "POST") {
      return json({ error: "Please send a POST request." }, 405);
    }

    try {
      const body = await request.json();
      const { action, prompt } = body;

      // REAL AI STORY GENERATION
      if (action === "story") {
        const idea = typeof prompt === "string" ? prompt.trim() : "";

        if (!idea || idea.length > 3000) {
          return json({ error: "Please enter a story idea (up to 3000 characters)." }, 400);
        }

        const category = String(body.category || "General story").slice(0, 80);
        const language = body.language === "Urdu" ? "Urdu" : "English";
        const style = String(body.style || "Cinematic").slice(0, 80);
        const duration = String(body.duration || "1 minute").slice(0, 40);

        const result = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
          messages: [
            {
              role: "system",
              content: "You are Animora AI, a creative screenwriter. Turn the user's idea into an original, coherent, engaging video story. Follow the requested language exactly. Organize the answer with a short title, then numbered scenes. For every scene provide: Visual direction (clear details for an image generator) and Voice-over (natural narration that can be spoken aloud). Match the requested category, visual style and duration. Keep continuity in characters, setting and events. For Islamic educational content, be respectful and do not invent Quran or Hadith quotations. Do not include explanations about being an AI."
            },
            {
              role: "user",
              content: "Write an original " + category + " video story in " + language +
                ". Visual style: " + style + ". Video duration: " + duration +
                ". Story idea: " + idea +
                ". Use a suitable number of scenes for this duration. Keep each voice-over concise and each visual direction specific."
            }
          ],
          max_completion_tokens: 1400,
          temperature: 0.8,
          chat_template_kwargs: { enable_thinking: false }
        });

        const storyText =
          result?.response ||
          result?.choices?.[0]?.message?.content ||
          result?.result?.response ||
          "";

        if (!storyText || typeof storyText !== "string") {
          return json({ error: "The AI model returned an empty story. Please try again." }, 502);
        }

        return json({ story: storyText });
      }

      // EXISTING AI IMAGE GENERATION (kept compatible)
      if (!prompt || typeof prompt !== "string" || prompt.length > 2048) {
        return json({ error: "Please enter a valid prompt." }, 400);
      }

      const result = await env.AI.run(
        "@cf/black-forest-labs/flux-1-schnell",
        {
          prompt: prompt,
          steps: 4
        }
      );

      if (!result || !result.image) {
        return json({ error: "The image model did not return an image." }, 502);
      }

      return json({
        image: "data:image/jpeg;base64," + result.image
      });

    } catch (error) {
      return json(
        { error: "AI request failed. Please try again in a moment." },
        500
      );
    }
  }
};