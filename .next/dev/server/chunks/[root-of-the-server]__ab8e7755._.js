module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Downloads/code/app/api/meal-plan-v2/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$code$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/code/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
async function POST(request) {
    try {
        const { preferences, regenerate } = await request.json();
        const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
        if (!apiKey) {
            throw new Error('GOOGLE_GENERATIVE_AI_API_KEY not set');
        }
        const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$code$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](apiKey);
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash-exp"
        });
        const regenerateNote = regenerate ? 'IMPORTANT: Generate COMPLETELY DIFFERENT restaurants. Use unique names and cuisines.' : '';
        const budgetText = preferences.budget ? `₹${preferences.budget} per person` : 'Any';
        const prompt = `You are an expert food recommendation AI. Generate 4 restaurant recommendations.

Preferences:
- Meals: ${preferences.mealTypes?.join(', ') || 'Any'}
- Company: ${preferences.company || 'Solo'}
- Cuisine: ${preferences.theme || 'Any'}
- Mood: ${preferences.mood || 'Any'}
- Budget: ${budgetText}
- Location: ${preferences.location?.address || 'User location'}
${regenerateNote}

Return JSON with 4 restaurants, each with name, cuisine, rating, reviews, distance, deliveryTime, priceRange, image URL, address, highlights, matchedPreferences, and 3-4 dishes with images.

Use Unsplash images: https://images.unsplash.com/photo-[id]?w=800&h=600&fit=crop

Return ONLY valid JSON.`;
        console.log("[v0] Calling AI...");
        const response = await model.generateContent(prompt);
        const text = response.response.text();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('No JSON in response');
        }
        const result = JSON.parse(jsonMatch[0]);
        return Response.json(result);
    } catch (error) {
        console.error('Error:', error);
        const mockId = Date.now() + Math.random();
        return Response.json({
            suggestions: [
                {
                    id: "r" + mockId + "-1",
                    name: "Spice Garden",
                    cuisine: "North Indian",
                    rating: 4.5,
                    reviews: 342,
                    distance: "1.2 km",
                    deliveryTime: "25-30 mins",
                    priceRange: "₹₹",
                    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
                    address: "123 MG Road, Bangalore",
                    highlights: [
                        "Free Delivery",
                        "Hygiene Rated"
                    ],
                    matchedPreferences: [
                        "Matches mood",
                        "Within budget"
                    ],
                    dishes: [
                        {
                            id: "d1",
                            name: "Butter Chicken",
                            description: "Tender chicken in rich gravy",
                            price: 420,
                            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
                            tags: [
                                "Bestseller"
                            ],
                            isVeg: false
                        }
                    ]
                },
                {
                    id: "r" + mockId + "-2",
                    name: "Urban Kitchen",
                    cuisine: "Italian",
                    rating: 4.7,
                    reviews: 567,
                    distance: "2.5 km",
                    deliveryTime: "30-35 mins",
                    priceRange: "₹₹₹",
                    image: "https://images.unsplash.com/photo-1555396273-f43b3e75a0be?w=800&h=600&fit=crop",
                    address: "45 Indiranagar, Bangalore",
                    highlights: [
                        "Premium Quality"
                    ],
                    matchedPreferences: [
                        "Great ambiance"
                    ],
                    dishes: [
                        {
                            id: "d2",
                            name: "Margherita Pizza",
                            description: "Fresh mozzarella and basil",
                            price: 450,
                            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
                            tags: [
                                "Classic"
                            ],
                            isVeg: true
                        }
                    ]
                },
                {
                    id: "r" + mockId + "-3",
                    name: "Dragon Wok",
                    cuisine: "Chinese",
                    rating: 4.4,
                    reviews: 289,
                    distance: "1.8 km",
                    deliveryTime: "20-25 mins",
                    priceRange: "₹₹",
                    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop",
                    address: "78 Koramangala, Bangalore",
                    highlights: [
                        "Fast Delivery"
                    ],
                    matchedPreferences: [
                        "Quick service"
                    ],
                    dishes: [
                        {
                            id: "d3",
                            name: "Kung Pao Chicken",
                            description: "Spicy stir-fried chicken",
                            price: 340,
                            image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop",
                            tags: [
                                "Spicy"
                            ],
                            isVeg: false
                        }
                    ]
                },
                {
                    id: "r" + mockId + "-4",
                    name: "Cafe Delight",
                    cuisine: "Cafe",
                    rating: 4.6,
                    reviews: 421,
                    distance: "0.8 km",
                    deliveryTime: "15-20 mins",
                    priceRange: "₹₹",
                    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
                    address: "12 HSR Layout, Bangalore",
                    highlights: [
                        "Cozy Ambiance"
                    ],
                    matchedPreferences: [
                        "Close to you"
                    ],
                    dishes: [
                        {
                            id: "d4",
                            name: "Club Sandwich",
                            description: "Triple-decker sandwich",
                            price: 280,
                            image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop",
                            tags: [
                                "Filling"
                            ],
                            isVeg: false
                        }
                    ]
                }
            ]
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ab8e7755._.js.map