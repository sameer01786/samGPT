# samGPT
A MERN based ChatGPT replica implemented from scratch using OpenAI.

## Deployment

The frontend is a Vite app and the API is an Express service. Deploy them separately:

1. Create a MongoDB Atlas database and an OpenAI API key.
2. Deploy `Frontend` to Vercel. Set the project root directory to `Frontend`, use `npm run build` as the build command, and `dist` as the output directory.
3. Deploy `Backend` to Render as a Node web service. Use `npm ci` as the build command and `npm start` as the start command.
4. Set these environment variables in Render:
   - `MONGODB_URI`: your MongoDB Atlas connection string
   - `OPENAI_API_KEY`: your OpenAI API key
   - `FRONTEND_URL`: the deployed Vercel origin, such as `https://your-app.vercel.app`
5. In Vercel, set `VITE_API_URL` to the Render service origin, such as `https://your-api.onrender.com`, then redeploy.

For local development, the frontend defaults to `http://localhost:8080` for the API. Never commit production credentials.
