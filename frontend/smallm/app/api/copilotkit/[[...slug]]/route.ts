// app/api/copilotkit/route.ts
import {
   CopilotRuntime,
   // createCopilotHonoHandler,
   // createCopilotEndpoint,
   createCopilotRuntimeHandler,
   InMemoryAgentRunner,
   BuiltInAgent
} from "@copilotkit/runtime/v2";
import { CrewAIAgent } from "@ag-ui/crewai";
// import { NextRequest } from "next/server";
// import { handle } from "hono/vercel"; depreciado --- usar @hono/vercel no lugar
// import { handle } from "@hono/vercel";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
   agents: {
      default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
      recipe: new CrewAIAgent({ url: "http://localhost:8000/simple-review-flow" }),
      simple_review_flow: new HttpAgent({
         url: "http://localhost:8000/simple-review-flow".replace(/\/$/, ""),
      }),
      ontologization: new HttpAgent({
         url: "http://localhost:8000/ontologization-flow"
      }),
      interrupt: new HttpAgent({
         url: "http://localhost:8000/interrupt"
      }),
   },
   runner: new InMemoryAgentRunner(),
});


// const app = createCopilotHonoHandler({
//   runtime,
//   basePath: "/api/copilotkit",
// });

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

// const handler = handle(app);
export const GET = handler;
export const POST = handler;