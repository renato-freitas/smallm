"use client";
// import { useState } from "react";
import Image from "next/image";
import Link from 'next/link';
// import { CopilotKit } from "@copilotkit/react-core";
import {
  CopilotKit,
  CopilotKitProvider,
  // CopilotChatConfigurationProvider
} from "@copilotkit/react-core/v2";
// import { CopilotChat } from "@copilotkit/react-core/v2";
import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { CopilotPopup } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
// import AproveEmail from "./api/copilotkit/aprove_email";
// import AproveEmail from "./api/copilotkit/aprove_email";



import { useRenderTool } from "@copilotkit/react-core/v2";
import { z } from "zod";



export default function Home() {

  // const [chatOpen, setChatOpen] = useState(false);

  // useRenderTool({
  //   name: "generate_recipe",
  //   parameters: z.object({
  //     title: z.string(),
  //     ingredients: z.array(z.string()),
  //   }),
  //   render: ({ args }) => <h1>title={args.title} ingredients={args.ingredients}</h1>,
  // });

  return (
    <div>

      <h1>Page 1 - Home</h1>

      {/* <Image src="/file.svg" alt="Profile" width={100} height={100} /> */}

      <h1>
        {/* <Link href="/hitl">Page 2 - HITL</Link> <br/> */}
        <Link href="/interrupt">Page 3 - Interrutp</Link> <br/>
        <Link href="/interrupt2">Page 4 - Interrupt</Link> <br/>
        <Link href="/ontologization">Page 5 - Ontologization</Link> <br/>
      </h1>


    </div>
    // <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="emailAgent" useSingleEndpoint={false}>
    //   <h1>SMaLLM</h1>
    //   <CopilotPopup agentId="recipe" />
    // </CopilotKitProvider>
  )
  {/* <CopilotSidebar agentId="recipe" labels={{ modalHeaderTitle: "Assistant" }} /> */ }

  {/* // <main className="h-screen max-w-2xl mx-auto p-4">
    // <main> */}

  {/* <div> */ }

  {/* </div> */ }



  {/* <nav>
          <button onClick={() => setChatOpen(true)}>Ask the assistant</button>
        </nav> */}


  {/* <CopilotSidebar
          open={chatOpen}
          onOpenChange={setChatOpen}
          labels={{ modalHeaderTitle: "Assistant" }} /> */}
  {/* // </main> */ }

  {/* // </CopilotChatConfigurationProvider> */ }
}
