"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
   CopilotKit,
   CopilotChat,
   useHumanInTheLoop,
   useInterrupt
} from "@copilotkit/react-core/v2";
import { z } from "zod";

type SchedulingPayload = {
   topic?: string;
   attendee?: string;
};

export default function Page2() {
   return (
      <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt">
         {/* <div style={{ height: "100vh", maxWidth: "800px", margin: "0 auto" }}> */}
         {/* <ChatComAprovacao /> */}
         <div>
            <h1>Page 2</h1>
            <Image src="/globe.svg" alt="Profile" width={100} height={100} />
            <Link href="/">Page 1</Link>
         </div>
         {/* </div> */}

         <div style={{ height: "100vh", maxWidth: "800px", margin: "0 auto" }}>
            <ChatComInterrupcao />
         </div>
      </CopilotKit>
   )
}


function ChatComInterrupcao() {
   useInterrupt({
      agentId: "ontologization",
      // renderInChat é true por padrão: exibe o card inline no histórico do chat
      renderInChat: true,
      render: ({ interrupt, resolve, cancel }) => {
         // No CrewAI Flow, o retorno do passo @human_feedback fica em metadata.crewai.output
         const crewaiOutput = (interrupt?.metadata)?.crewai?.output;
         console.log("INTERRUPT: ")
         const mensagem =
            typeof crewaiOutput === "string"
               ? crewaiOutput
               : crewaiOutput?.message || interrupt?.message || "Deseja aprovar esta ação?";

         return (
            <div
               style={{
                  padding: "16px",
                  margin: "8px 0",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  backgroundColor: "#f8fafc",
               }}
            >
               <p style={{ margin: "0 0 12px 0", fontWeight: 500 }}>
                  {mensagem}
               </p>
               <div style={{ display: "flex", gap: "8px" }}>
                  <button
                     onClick={() => resolve("Aprovado")}
                     style={{
                        padding: "8px 16px",
                        backgroundColor: "#16a34a",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                     }}
                  >
                     Aprovar
                  </button>
                  <button
                     onClick={() => resolve("Rejeitado")}
                     style={{
                        padding: "8px 16px",
                        backgroundColor: "#dc2626",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                     }}
                  >
                     Rejeitar
                  </button>
                  {cancel && (
                     <button
                        onClick={() => cancel()}
                        style={{
                           padding: "8px 16px",
                           backgroundColor: "transparent",
                           border: "1px solid #cbd5e1",
                           borderRadius: "6px",
                           cursor: "pointer",
                        }}
                     >
                        Cancelar Execução
                     </button>
                  )}
               </div>
            </div>
         );
      },
   });

   return <CopilotChat />;
}



