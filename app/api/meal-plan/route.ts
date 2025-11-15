import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: Request) {
  try {
    const { preferences } = await request.json()

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    console.log("[v0] API Key present:", !!apiKey);
    console.log("[v0] API Key length:", apiKey?.length);
    
    if (!apiKey) {
      throw new Error('GOOGLE_GENERATIVE_AI_API_KEY environment variable is not set. Please add your Google API key to the Vars section in the sidebar.');
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are a professional nutritionist and meal planning expert. Generate a detailed meal plan based on these preferences:

Meal Types: ${preferences.mealType.join(', ')}
Mood: ${preferences.mood}
Theme: ${preferences.theme}
Occasion: ${preferences.occasion}
Budget Range: ₹${preferences.budget[0]} - ₹${preferences.budget[1]}
Cuisines: ${preferences.cuisine.join(', ') || 'Any'}
Dietary: ${preferences.dietary.join(', ') || 'No restrictions'}
Special Notes: ${preferences.ingredients || 'None'}

For each meal, provide:
1. Dish name
2. Brief description (1-2 sentences)
3. Restaurant suggestion
4. Estimated price in rupees
5. Calories (estimate)
6. Prep/delivery time
7. Key tags (vegetarian, spicy, quick, etc.)

Format as JSON:
{
  "mealPlan": [
    {
      "mealType": "string",
      "meals": [
        {
          "name": "string",
          "description": "string",
          "restaurant": "string",
          "price": number,
          "calories": number,
          "prepTime": "string",
          "tags": ["string"]
        }
      ],
      "totalPrice": number
    }
  ]
}

Return ONLY valid JSON.`

    console.log("[v0] Sending request to Google Generative AI...");
    const response = await model.generateContent(prompt);
    const text = response.response.text();
    console.log("[v0] Received response from Google API");

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to parse meal plan response')
    }

    const mealPlan = JSON.parse(jsonMatch[0])
    console.log("[v0] Successfully generated meal plan");
    return Response.json(mealPlan)

  } catch (error) {
    console.error('Meal planning error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate meal plan';
    console.log("[v0] Error details:", errorMessage);
    
    return Response.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
