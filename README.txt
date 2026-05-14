Career Advisor 2x2 Netlify Version

This version uses hidden version-code links instead of visible advisor/alignment links.

Four links after deployment:
1. Human + High alignment:
https://dazzling-daifuku-f27db8.netlify.app/?version=K7Q

2. Human + Low alignment:
https://dazzling-daifuku-f27db8.netlify.app/?version=M4P

3. AI + High alignment:
https://dazzling-daifuku-f27db8.netlify.app/?version=R9T

4. AI + Low alignment:
https://dazzling-daifuku-f27db8.netlify.app/?version=V2X

Required Netlify environment variable:
OPENAI_API_KEY = your complete OpenAI API key

Do NOT add OPENAI_MODEL in Netlify.
The model is already set in netlify/functions/chat.js:
const MODEL = "gpt-4";

Upload these files to GitHub, connect the GitHub repo to Netlify, then redeploy.
