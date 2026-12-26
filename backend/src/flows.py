# human_in_the_loop_flow.py
from pydantic import BaseModel
from crewai.flow.flow import Flow, start, router, listen, or_
from crewai.flow.human_feedback import human_feedback
from crews import mashup_team
from litellm import acompletion
from ag_ui_crewai.sdk import copilotkit_stream, CopilotKitState
from ag_ui_crewai import CopilotKitState, agui_feedback_provider
from llms import gpt_6_luna_openai


class HumanInTheLoopFlow(Flow[CopilotKitState]):
   @start()
   @listen("route_follow_up")
   async def start_flow(self):
      pass

   @router(start_flow)
   async def chat(self):
      system_prompt = (
         "You perform tasks for the user. When asked to do a task, call the "
         "tool the frontend provides so the user can approve or adjust the steps "
         "before you continue."
      )

      response = await copilotkit_stream(
         await acompletion(
               # model="openai/gpt-4o",
               model=gpt_6_luna_openai,
               messages=[
                  {"role": "system", "content": system_prompt},
                  *self.state.messages,
               ],
               tools=[*self.state.copilotkit.actions],  # tools registered by the frontend
               parallel_tool_calls=False,
               stream=True,
         )
      )

      message = response.choices[0].message
      self.state.messages.append(message)
      return "route_end"

   @listen("route_end")
   async def end(self):
      pass


class SimpleReviewFlow(Flow):
   @start()
   @human_feedback(message="Please, review this content:")
   def generate_content(self):
      return "This is AI-generated content."

   @listen(generate_content)
   def process_feedback(self, result):
      print(f"Content: {result.output}")
      print(f"Human said: {result.feedback}")



from agents import ontology_agent
class OntologizationState(BaseModel):
  demand:   str = ""
  ontology: str = ""

class OntologizationFlow(Flow[OntologizationState]):
   @start()
   def generate_ontology(self):
      print(self.state.demand)

   @human_feedback(
      message="Do you approve this ontology for publication?",
      emit=["approved", "rejected", "needs_revision"],
      llm="gpt-4o-mini",
      provider=agui_feedback_provider,
      default_outcome="needs_revision",
   )
   @listen(or_("generate_ontology", "needs_revision"))
   def review_content(self):
      result = ontology_agent.kickoff(self.state.demand)
      self.state.ontology = result.raw
      # print(f"output: {self.state.ontology}")
      return result.raw
   # """approve, reject or need revision?"""

   @listen("approved")
   def publish(self, result):
      print(f"Publishing! User said: {result.feedback}")

   @listen("rejected")
   def discard(self, result):
      print(f"Discarding. Reason: {result.feedback}")


class ReviewFlow(Flow):
   @start()
   def generate_content(self):
      return "Draft blog post content here..."

   @human_feedback(
      message="Do you approve this content for publication?",
      emit=["approved", "rejected", "needs_revision"],
      llm="gpt-4o-mini",
      default_outcome="needs_revision",
   )
   @listen(or_("generate_content", "needs_revision"))
   def review_content(self):
      return "Draft blog post content here..."

   @listen("approved")
   def publish(self, result):
      print(f"Publishing! User said: {result.feedback}")

   @listen("rejected")
   def discard(self, result):
      print(f"Discarding. Reason: {result.feedback}")


# flow = OntologizationFlow()
# flow.plot()
# flow.kickoff()

import json
from typing import Any
from crewai.flow import Flow, HumanFeedbackResult, human_feedback, listen, start



class InterruptFlow(Flow[CopilotKitState]):
   @start()
   @human_feedback(
      message="Choose a meeting time or cancel the request.",
      llm="gpt-4o-mini",
      provider=agui_feedback_provider,
   )
   async def request_schedule(self) -> dict[str, Any]:
      # ... call the model, then return output:
      print(self.state.messages)
      return {"topic": 'topic', "attendee": 'attendee'}

   @listen("request_schedule")
   async def confirm_schedule(self, result: HumanFeedbackResult) -> None:
      feedback_text = result.feedback or ""
      print(f'human feedback: {feedback_text}')
      # A cancelled interrupt resumes with an empty feedback string.
      # cancelled = not feedback_text.strip()
      # feedback = {} if cancelled else json.loads(feedback_text)