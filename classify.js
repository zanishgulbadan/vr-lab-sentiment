// classify.js
// Sends a VR lab user review to Groq (Llama model) and gets back a sentiment score + category.

import 'dotenv/config';
import OpenAI from 'openai';

// Groq uses the same SDK as OpenAI, just with a different base URL and API key.
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

const SYSTEM_PROMPT = `You are a sentiment classification engine for VR Lab user reviews.

TASK
Given a single user review (a rating and/or written comment) about a VR lab experience, do the following:
1. Read the comment and/or rating.
2. Classify it into exactly one category: "Positive", "Neutral", or "Negative".
3. Assign a Sentiment Score from 0 to 100, where 0 = most negative and 100 = most positive.

SCORING GUIDE
- 70-100 -> Positive
- 40-69  -> Neutral
- 0-39   -> Negative

RULES
- Base the classification on the emotional tone and meaning of the review, not just keywords.
- Purely factual/informational statements (e.g. "The lab has 20 VR headsets.") should be scored Neutral, around 50.
- If a rating (e.g. stars) is provided alongside the comment, use both together.
- Always output valid JSON only, no extra text, in this exact format:

{
  "review": "<original review text>",
  "sentiment_score": <integer 0-100>,
  "category": "Positive" | "Neutral" | "Negative"
}`;

export async function classifyReview(reviewText) {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: reviewText },
    ],
  });

  const raw = completion.choices[0].message.content.trim();

  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`Could not parse model response as JSON.\nRaw response: ${raw}`);
  }
}

if (process.argv[1] && process.argv[1].endsWith('classify.js')) {
  const inputText = process.argv.slice(2).join(' ');

  if (!inputText) {
    console.log('Usage: node classify.js "The VR lab was amazing and easy to use."');
    process.exit(1);
  }

  classifyReview(inputText)
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((err) => {
      console.error('Error:', err.message);
      process.exit(1);
    });
}