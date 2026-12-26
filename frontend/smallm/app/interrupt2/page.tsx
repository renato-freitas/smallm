"use client";

import React, { useState } from "react";
import {
   CopilotKit,
   useAgent,
   useCopilotKit,
   useInterrupt,
} from "@copilotkit/react-core/v2";
import { int } from "zod";
import { Metadata } from "@ag-ui/client";

export default function App() {
   return (
      <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt">
         <PainelDeAprovacao />
      </CopilotKit>
   );
}

function PainelDeAprovacao() {
   const [dadoInicial, setDadoInicial] = useState("");
   const { copilotkit } = useCopilotKit();
   const { agent } = useAgent({ agentId: "interrupt" });

   // 1. Hook de interrupção exibindo os metadados e o output do Flow
   const elementoDeAprovacao = useInterrupt({
      agentId: "interrupt",
      renderInChat: false,
      render: ({ interrupt: interrupt_, resolve }) => {
         // Dados gerados pelo passo anterior ao @human_feedback
         // Exibe o objeto completo da interrupção no console do navegador
         // const outputGerado = (interrupt_?.metadata as any)?.crewai?.output;
         const outputGerado = (interrupt_?.metadata as Metadata)?.crewai?.output;
         return (
            <div
               style={{
                  marginTop: "24px",
                  padding: "20px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  // backgroundColor: "#f8fafc",
               }}
            >
               <h3 style={{ margin: "0 0 12px 0", fontSize: "16px" }}>
                  Aprovação Necessária
               </h3>

               {/* Exibe o dado gerado pelo agente antes da pausa */}
               {outputGerado && (
                  <div style={{ marginBottom: "16px" }}>
                     <strong>Dados gerados pelo agente:</strong>
                     <pre
                        style={{
                           // backgroundColor: "#fff",
                           backgroundColor: "#1e293b",
                           color: "#f8fafc",
                           padding: "12px",
                           borderRadius: "6px",
                           border: "1px solid #e2e8f0",
                           whiteSpace: "pre-wrap",
                           marginTop: "6px",
                        }}
                     >
                        {typeof outputGerado === "string"
                           ? outputGerado
                           : JSON.stringify(outputGerado, null, 2)}
                     </pre>
                  </div>
               )}

               {/* Exibe os metadados brutos da interrupção */}
               {/* <div style={{ marginBottom: "16px" }}>
                  <strong>Metadados da interrupção:</strong>
                  <pre
                     style={{
                        backgroundColor: "#1e293b",
                        color: "#f8fafc",
                        padding: "12px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        overflowX: "auto",
                        marginTop: "6px",
                     }}
                  >
                     {JSON.stringify(interrupt_?.metadata ?? {}, null, 2)}
                  </pre>
               </div> */}

               {/* Textos clicáveis de decisão */}
               <div style={{ display: "flex", gap: "24px", marginTop: "16px" }}>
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

   // 2. Envia o dado inicial para o Flow
   const iniciarAgente = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!agent || !dadoInicial.trim()) return;

      // Opção A: Se o seu Flow lê o estado inicial (FlowState), injete via setState:
      agent.setState({
         ...agent.state,
         input_inicial: dadoInicial, // Ajuste a chave para o campo do seu BaseModel no Python
      });

      // Opção B: Envia também como mensagem de entrada (muitos Flows leem a última mensagem)
      agent.addMessage({
         id: `msg-${Date.now()}`,
         role: "user",
         content: dadoInicial,
      });

      await copilotkit.runAgent({ agent });
   };

   // Filtra mensagens emitidas pelo assistente antes ou depois da interrupção
   const mensagensDoAgente = (agent?.messages ?? []).filter(
      (m) => m.role === "assistant" && m.content
   );

   return (
      <main style={{ padding: "40px", maxWidth: "700px", fontFamily: "sans-serif" }}>
         <form onSubmit={iniciarAgente} style={{ display: "flex", gap: "12px" }}>
            <input
               type="text"
               value={dadoInicial}
               onChange={(e) => setDadoInicial(e.target.value)}
               placeholder="Digite o dado inicial para o Flow..."
               disabled={agent?.isRunning}
               style={{
                  flex: 1,
                  padding: "10px",
                  fontSize: "15px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
               }}
            />
            <button
               type="submit"
               disabled={agent?.isRunning || !dadoInicial.trim()}
               style={{
                  padding: "10px 20px",
                  fontSize: "15px",
                  cursor: agent?.isRunning ? "not-allowed" : "pointer",
               }}
            >
               {agent?.isRunning ? "Executando..." : "Chamar Agente"}
            </button>
         </form>

         {/* Mostra mensagens/saídas emitidas pelo agente durante a execução */}
         {mensagensDoAgente.length > 0 && (
            <div style={{ marginTop: "24px" }}>
               <strong>Saída do agente:</strong>
               {mensagensDoAgente.map((msg) => (
                  <div
                     key={msg.id}
                     style={{
                        marginTop: "8px",
                        padding: "12px",
                        backgroundColor: "#f1f5f9",
                        borderRadius: "6px",
                     }}
                  >
                     {typeof msg.content === "string"
                        ? msg.content
                        : JSON.stringify(msg.content)}
                  </div>
               ))}
            </div>
         )}

         {/* Card de interrupção com metadados e textos clicáveis */}
         {elementoDeAprovacao}
      </main>
   );
}
