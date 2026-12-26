from typing import TypedDict
from crewai import Agent, Crew, Task
from langgraph.graph import END, START, StateGraph


# 1. Defina o Estado do LangGraph
class GraphState(TypedDict):
  requisito: str
  ontologia: str
  rdf: str


# 2. Crie o Agente e a Tarefa no CrewAI
pesquisador = Agent(
   role="Engenheiro do Conhecimento e Ontologista.",
   goal="Gerar ontologia RDF/OWL para representar conhecimento extraído de texto em linguagem natural.",
   backstory="Especialista em construção de ontologia RDF/OWL utilizando"
   "padrões W3C. Pronfundo conhecimento em reconhecimento de entidades e relacionamento.",
   verbose=True,
)


# 3. Encapsule o CrewAI dentro de uma função de nó do LangGraph
def no_crewai_pesquisa(state: GraphState):
   tarefa = Task(
      description=f"Gere uma ontologia RDF/OWL a partir do seguinte texto: {state['requisito']}",
      expected_output="Uma ontologia RDF/OWL em formato Turtle (.ttl).",
      agent=pesquisador,
   )

   crew = Crew(agents=[pesquisador], tasks=[tarefa])
   resultado = crew.kickoff()

   # Atualiza o estado do LangGraph com a saída do CrewAI (converta para string)
   return {"ontologia": str(resultado)}


# Outro nó comum no LangGraph para demonstrar a continuidade do fluxo
def no_revisao_simples(state: GraphState):
   texto_final = f"[REVISADO]\n{state['ontologia']}"
   return {"rdf": texto_final}


# 4. Monte e compile o Grafo
workflow = StateGraph(GraphState)

workflow.add_node("pesquisa_crew", no_crewai_pesquisa)
workflow.add_node("revisao", no_revisao_simples)

workflow.add_edge(START, "pesquisa_crew")
workflow.add_edge("pesquisa_crew", "revisao")
workflow.add_edge("revisao", END)

app = workflow.compile()

# 5. Execute o fluxo
resposta = app.invoke({"topico": "Integração de agentes autônomos"})
print(resposta["revisado"])