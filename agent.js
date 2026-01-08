import { OpenAI } from "https://cdn.skypack.dev/openai";

const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY";
const openai = new OpenAI({ apiKey: OPENAI_API_KEY, dangerouslyAllowBrowser: true });

async function runTravelAgent(goal) {
  const planElement = document.getElementById("plan");
  planElement.innerHTML = "Planning your trip...";

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a travel agent.",
        },
        {
          role: "user",
          content: `Plan a trip with the following goal: ${goal}`,
        },
      ],
    });

    const plan = response.choices[0].message.content;
    planElement.innerHTML = plan;
  } catch (error) {
    console.error("Error running travel agent:", error);
    planElement.innerHTML = "Sorry, there was an error planning your trip. Please try again.";
  }
}

window.runTravelAgent = runTravelAgent;
