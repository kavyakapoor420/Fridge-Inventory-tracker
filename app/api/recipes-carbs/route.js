import { NextResponse } from "next/server";

const API_KEY = "sWN2pC3Nt1QA-P8FPF0EwX3CbIdzjUEJJ9AcIOwLZzD5mNfI";

export async function GET() {
  try {
    const response = await fetch(
      "https://api.foodoscope.com/recipe2-api/recipe-carbo/recipes-by-carbs?minCarbs=0&maxCarbs=75&limit=10",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Foodoscope API failed" },
        { status: response.status }
      );
    }

    // ⚠️ READ BODY ONLY ONCE
    const data = await response.json();

    return NextResponse.json(data); // send full object
  } catch (err) {
    console.error("API ERROR:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
