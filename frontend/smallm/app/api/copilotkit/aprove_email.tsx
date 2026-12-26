// src/app/page.tsx
"use client";

import {
   CopilotKit,
   CopilotKitProvider,
   CopilotChat,
   useHumanInTheLoop,
   ToolCallStatus,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { z } from "zod";

function AprovacaoEmail() {
   useHumanInTheLoop({
      name: "confirmarEnvioEmail",
      description: "Pede confirmação humana antes de enviar um e-mail.",
      parameters: z.object({
         destinatario: z.string().describe("E-mail do destinatário"),
         assunto: z.string().describe("Assunto do e-mail"),
         corpo: z.string().describe("Corpo da mensagem"),
      }),
      render: ({ args, status, respond }) => {
         if (status === ToolCallStatus.Executing && respond) {
            return (
               <div className="border p-4 rounded-lg my-2 bg-gray-50">
                  <p><strong>Para:</strong> {args.destinatario}</p>
                  <p><strong>Assunto:</strong> {args.assunto}</p>
                  <p className="my-2">{args.corpo}</p>
                  <div className="flex gap-2">
                     <button
                        className="px-3 py-1 bg-green-600 text-white rounded"
                        onClick={() => respond("APROVADO pelo usuário.")}
                     >
                        Aprovar
                     </button>
                     <button
                        className="px-3 py-1 bg-red-600 text-white rounded"
                        onClick={() => respond("CANCELADO pelo usuário.")}
                     >
                        Cancelar
                     </button>
                  </div>
               </div>
            );
         }

         if (status === ToolCallStatus.Complete) {
            return <p className="text-sm text-gray-500">Resposta enviada ao agente.</p>;
         }

         return null;
      },
   });

   return null;
}

export default function AproveEmail() {
   return (
      <CopilotKit runtimeUrl="/api/copilotkit" agentId="emailAgent" useSingleEndpoint={false}>
         {/* <main className="h-screen max-w-2xl mx-auto p-4"> */}
         <main>
            <AprovacaoEmail />
            <CopilotChat />
         </main>
      </CopilotKit>
   );
}
