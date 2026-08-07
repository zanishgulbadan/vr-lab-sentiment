// batch-example.js
// Example: classify multiple reviews at once (e.g. reviews pulled from your database).

import { classifyReview } from './classify.js';

const sampleReviews = [
  'The VR lab was excellent and very interactive.',
  'The lab was okay, but it could be improved.',
  'The equipment was faulty and the session was disappointing.',
  'The lab has 20 VR headsets.',
];

async function run() {
  console.log('Classifying reviews...\n');

  for (const review of sampleReviews) {
    const result = await classifyReview(review);
    console.log(
      `[${String(result.sentiment_score).padStart(3, ' ')}%] ${result.category.padEnd(8, ' ')} - "${result.review}"`
    );
  }
}

run().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});