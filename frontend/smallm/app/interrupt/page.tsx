"use client";

import React, { useState } from "react";
import {
   CopilotKit,
   useAgent,
   useCopilotKit,
   useInterrupt,
} from "@copilotkit/react-core/v2";

export default function App() {
   return (
      <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt">
         <PainelDeExecucao />
      </CopilotKit>
   );
}

function PainelDeExecucao() {
   const [dadoInicial, setDadoInicial] = useState("");
   const { copilotkit } = useCopilotKit();
   const { agent } = useAgent({ agentId: "interrupt" });

   // 1. Configura o useInterrupt fora do chat (renderInChat: false)
   const elementoDeAprovacao = useInterrupt({
      agentId: "interrupt",
      renderInChat: false,
      render: ({ interrupt, resolve }) => {
         // Extrai a mensagem enviada pelo CrewAI Flow (se houver)
         const crewaiOutput = (interrupt?.metadata as any)?.crewai?.output;
         console.log("crewai output", crewaiOutput)
         const detalhe =
            typeof crewaiOutput === "string"
               ? crewaiOutput
               : crewaiOutput?.message || interrupt?.message || "Aprovar continuação do fluxo?";

         return (
            <div style={{ marginTop: "24px" }}>
               <p style={{ marginBottom: "12px", color: "#334155" }}>{detalhe}</p>
               <div style={{ display: "flex", gap: "20px" }}>
                  <span
                     role="button"
                     tabIndex={0}
                     onClick={() => resolve("Aprovado")}
                     style={{
                        color: "#16a34a",
                        fontWeight: "bold",
                        textDecoration: "underline",
                        cursor: "pointer",
                     }}
                  >
                     Aprovar
                  </span>

                  <span
                     role="button"
                     tabIndex={0}
                     onClick={() => resolve("Rejeitado")}
                     style={{
                        color: "#dc2626",
                        fontWeight: "bold",
                        textDecoration: "underline",
                        cursor: "pointer",
                     }}
                  >
                     Rejeitar
                  </span>
               </div>
            </div>
         );
      },
   });

   // 2. Função para iniciar o Flow sem precisar de uma caixa de chat
   const iniciarAgente = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!agent || !dadoInicial.trim()) return;
      // if (!agent) return;

      // Opção A: Se o seu Flow lê o estado inicial (FlowState), injete via setState:
      // agent.setState({
      //    ...agent.state,
      //    input_inicial: dadoInicial, // Ajuste a chave para o campo do seu BaseModel no Python
      // });

      // Adiciona uma mensagem inicial para engatilhar o Flow
      agent.addMessage({
         id: `msg-${Date.now()}`,
         role: "user",
         content: "Iniciar fluxo",
      });

      await copilotkit.runAgent({ agent });
   };

   return (
      <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
         <button
            onClick={iniciarAgente}
            disabled={agent?.isRunning}
            style={{
               padding: "10px 20px",
               fontSize: "16px",
               cursor: agent?.isRunning ? "not-allowed" : "pointer",
            }}
         >
            {agent?.isRunning ? "Executando..." : "Chamar Agente"}
         </button>

         {/* 3. Renderiza os textos clicáveis apenas quando houver interrupção */}
         {elementoDeAprovacao}
      </main>
   );
}
