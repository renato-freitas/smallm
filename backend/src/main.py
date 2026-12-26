
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# from src.routers import stage_1, stage_2, stage_3
# , hitl_routes
from constants import TAG_INDEX
from ag_ui_crewai.endpoint import add_crewai_flow_fastapi_endpoint
from ag_ui_crewai.endpoint import add_crewai_crew_fastapi_endpoint
from crews import mashup_team
from flows import HumanInTheLoopFlow, SimpleReviewFlow, ReviewFlow

app = FastAPI(title="CrewAI Specialized Agents Server")
@app.get("/", tags=[TAG_INDEX], description="Route to Home of App.")
def route_index():
	return {"message": "Hello World! I'm Incremental RDB2RDF View Maintenance Tool!!"}

@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
	return {"item_id": item_id, "q": q}

add_crewai_crew_fastapi_endpoint(
	app=app,
	crew=mashup_team,
	path="/mashup_team"
)

add_crewai_flow_fastapi_endpoint(
	app=app,
	flow=HumanInTheLoopFlow(),
	path="/human_in_the_loop",
)

add_crewai_flow_fastapi_endpoint(
	app=app,
	flow=ReviewFlow(),
	path="/ReviewFlow",
)


add_crewai_flow_fastapi_endpoint(
	app=app,
	flow=SimpleReviewFlow(),
	path="/simple-review-flow",
	conversational=True
)

from flows import OntologizationFlow
add_crewai_flow_fastapi_endpoint(
	app=app,
	flow=OntologizationFlow(),
	path="/ontologization-flow",
	emit_interrupt_outcome=True,
	enable_legacy_on_interrupt_event=False,
)

from flows import InterruptFlow
add_crewai_flow_fastapi_endpoint(
	app=app,
	flow=InterruptFlow(),
	path="/interrupt",
	emit_interrupt_outcome=True,
	enable_legacy_on_interrupt_event=False,
)

# app.include_router(stage_1.router)
# app.include_router(stage_2.router)
# app.include_router(stage_3.router)
# app.include_router(hitl_routes.router)


origins = [
	"http://localhost:3002",
	"https://localhost.tiangolo.com",
	"http://localhost",
	"http://localhost:8080",
	"http://localhost:5173",
	"http://127.0.0.1:5173",
]

app.add_middleware(
	CORSMiddleware,
	allow_origins=origins,
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)





