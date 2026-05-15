import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      visaType, 
      nationality, 
      employment, 
      marital, 
      children, 
      funding, 
      prevVisit 
    } = body;

    const prompt = `Generate a detailed UK visa document checklist for:
- Visa type: ${visaType}
- Nationality: ${nationality}
- Employment status: ${employment}
- Marital status: ${marital}
- Children: ${children}
- Funding source: ${funding}
- Previous UK visits: ${prevVisit}

Return ONLY valid JSON, no markdown formatting, no code blocks.
The JSON structure MUST be exactly:
{
  "visa_name": "string (full formal name of the visa)",
  "categories": [
    {
      "name": "category name (e.g., Identity & Travel, Financial Evidence, Supporting Documents, etc.)",
      "documents": [
        {
          "name": "document name",
          "tip": "detailed explanation of what this document should contain (2-3 sentences)",
          "important": boolean
        }
      ]
    }
  ],
  "tips": [
    "practical tip string (max 5 tips)"
  ]
}

Include 4-6 categories with 3-6 documents each. Mark critical documents as important:true. Tips should be specific to their situation.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert UK immigration consultant. Provide precise, up-to-date document checklists in JSON format.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      max_tokens: 3000,
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(chatCompletion.choices[0].message.content || '{}');
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Groq API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate checklist', details: error.message },
      { status: 500 }
    );
  }
}
