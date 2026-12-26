// "use client";
// import { useHumanInTheLoop } from "@copilotkit/react-core/v2";
// import { useEffect, useState } from "react";
// import { z } from "zod";

// function StepReview({ steps, waiting, onConfirm }) {
//    const [choices, setChoices] = useState(steps);

//    const toggle = (i) =>
//       setChoices((prev) =>
//          prev.map((s, idx) =>
//             idx === i
//                ? { ...s, status: s.status === "enabled" ? "disabled" : "enabled" }
//                : s
//          )
//       );

//    return (
//       <div>
//          {choices.map((step, i) => (
//             <label key={i}>
//                <input
//                   type="checkbox"
//                   checked={step.status === "enabled"}
//                   disabled={!waiting}
//                   onChange={() => toggle(i)}
//                />
//                {step.description}
//             </label>
//          ))}
//          <button disabled={!waiting} onClick={() => onConfirm(choices)}>
//             Confirm
//          </button>
//       </div>
//    );
// }



// useHumanInTheLoop({
//    agentId: "human_in_the_loop",
//    name: "generate_task_steps",
//    parameters: z.object({
//       steps: z.array(
//          z.object({
//             description: z.string(),
//             status: z.enum(["enabled", "disabled", "executing"]),
//          })
//       ),
//    }),
//    render: ({ args, respond, status }) => (
//       <StepReview
//          steps={args.steps ?? []}
//          // `status === "executing"` means the agent is waiting for the user
//          waiting={status === "executing"}
//          onConfirm={(chosen) => respond?.(chosen)}
//       />
//    ),
// });
