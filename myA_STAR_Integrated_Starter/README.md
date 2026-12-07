# myA STAR – integrated website + Knowledge Hub starter

This is the first integrated project foundation. It includes a branded homepage, shared navigation, qualification pathway cards, a Knowledge Hub page, and a Node.js backend scaffold for STAR AI research and expert-request routing.

## Included
- `index.html` – homepage and main navigation
- `knowledge-hub/index.html` – ASK AI / ASK THE EXPERT interface
- `css/site.css` and `css/knowledge-hub.css` – responsive styles
- `js/knowledge-hub.js` – frontend API integration
- `server/server.js` – backend API
- `.env.example` – server-only credentials template

## Run locally
Requirements: Node.js 20+ and npm.

1. Extract this project.
2. In the project folder run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your own API credentials to `.env` (never add them to HTML/JavaScript or Git).
5. Run `npm start`.
6. Open `http://localhost:3000`.

The homepage links to the Knowledge Hub. The AI page sends questions to `/api/ask`; the backend optionally searches Tavily and uses the OpenAI Responses API to compose a level-appropriate answer with source links.

## Configure STAR AI
- Set `OPENAI_API_KEY` to an API key created for your server.
- Set `OPENAI_MODEL` to a model available to your API project.
- Set `TAVILY_API_KEY` to enable web research. Without it, the AI endpoint can still answer from model knowledge, but no live source list is retrieved.
- Check `GET /api/health` to see which integrations are configured.

Official technical references:
- OpenAI API quickstart: https://developers.openai.com/api/docs/quickstart
- OpenAI API security guidance: https://developers.openai.com/api/reference/overview
- Tavily Search API overview: https://help.tavily.com/articles/4840311948-tavily-search-api

## Security and production checklist
This is a development starter, not a production deployment for children. Before launch:
- use HTTPS and deploy the backend to a server platform; GitHub Pages cannot run this Node server;
- configure strict CORS and a Content Security Policy for the real production domain;
- add authentication/abuse prevention appropriate to your audience, stronger per-user quotas and monitoring;
- implement child privacy, parental/guardian consent requirements where applicable, data minimisation, retention/deletion controls and safeguarding review;
- assess AI output quality, citation quality and age suitability;
- set spending limits and monitor provider usage;
- implement safe file upload separately before enabling image attachments;
- configure a staffed expert workflow and clear response-time expectations;
- add durable storage only after privacy and security design;
- have the academic syllabus coverage independently checked for the relevant exam session.

## Important hosting note
GitHub Pages can host the static frontend only. It cannot host `server/server.js`, protect server secrets, or provide the AI/search backend. Deploy the backend separately and configure the frontend API base URL for that deployment before publishing. Never expose provider keys in public JavaScript.

## Current scope
The homepage, navigation, Knowledge Hub UI and API integration code are included. The backend returns a clear configuration error until API keys are supplied. Human expert submissions require an actual staffed workflow endpoint. Student accounts, dashboard persistence, course content, question bank, exam engine, revision programmes and secure image uploads are not implemented in this starter yet.
