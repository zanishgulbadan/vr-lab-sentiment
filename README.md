# VR lab review sentiment classifier

This is a small Node.js project that takes any user review and sends it to Claude
to get back a sentiment score (0-100) and a category (Positive / Neutral / Negative).

## Steps in VS Code

### 1. Open the folder
Open VS Code, then use File > Open Folder to open this vr-lab-sentiment folder.

### 2. Check if Node.js is installed
Open the terminal inside VS Code (Terminal > New Terminal), and type:

node -v

If a version number appears (like v20.x.x), Node.js is already installed. If you get an
error, go to nodejs.org first and install Node.js (LTS version).

### 3. Install dependencies
In the terminal, type:

npm install

This will install the @anthropic-ai/sdk and dotenv packages.

### 4. Add your API key
- Create a new file named .env (starts with a dot).
- Add your Anthropic API key inside it:

ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx

You can get an API key from console.anthropic.com (Settings > API Keys).

Important: never push the .env file to GitHub - it contains your private key.

### 5. Classify a single review
In the terminal, type (put your review text in quotes):

node classify.js "The VR lab was amazing and easy to use."

The output will look like this:

{
  "review": "The VR lab was amazing and easy to use.",
  "sentiment_score": 95,
  "category": "Positive"
}

### 6. Classify multiple reviews at once
The batch-example.js file already has 4 sample reviews. To run it:

npm run batch

This will print the score and category for each review.

## Overview of files

| File | Purpose |
|---|---|
| classify.js | Main function - takes a review, sends it to Claude, returns score + category |
| batch-example.js | Example - classifies multiple reviews at once |
| .env | Your API key (you create this yourself) |
| package.json | Project dependencies |