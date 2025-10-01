// import { createSlice, nanoid } from "@reduxjs/toolkit";
// import { addCandidate } from "../candidates/candidateSlice";

// const sampleQuestions = {
//   easy: [
//     "What is JSX in React?",
//     "How do you include CSS in a React component?",
//   ],
//   medium: [
//     "Explain how useEffect works with dependencies.",
//     "How do you manage global state in a React/Node application?",
//   ],
//   hard: [
//     "Explain React reconciliation.",
//     "How would you optimize a Node.js server for high performance?",
//   ],
// };

// const interviewSlice = createSlice({
//   name: "interview",
//   initialState: {
//     activeCandidate: { id: null, name: null, email: null, phone: null },
//     questionIndex: 0,
//     responses: [],
//     status: "idle", // idle, collecting, ready, running, finished
//     chatHistory: [],
//   },
//   reducers: {
//     setCandidateFromResume: (state, action) => {
//       state.activeCandidate = {
//         ...state.activeCandidate,
//         ...action.payload,
//         id: nanoid(),
//       };
//       const missing = ["name", "email", "phone"].filter(f => !action.payload[f]);
//       state.status = missing.length ? "collecting" : "ready";
//       state.chatHistory.push({ role: "system", text: "Resume uploaded." });
//       if (missing.length) {
//         state.chatHistory.push({
//           role: "ai",
//           text: `Missing fields: ${missing.join(", ")}. Please provide them.`,
//         });
//       } else {
//         state.chatHistory.push({ role: "ai", text: "All fields found ✅. Ready to begin." });
//       }
//     },
//     collectField: (state, action) => {
//       const { field, value } = action.payload;
//       state.activeCandidate[field] = value;
//       state.chatHistory.push({ role: "candidate", text: value });
//       const missing = ["name", "email", "phone"].filter(k => !state.activeCandidate[k]);
//       if (missing.length === 0) {
//         state.status = "ready";
//         state.chatHistory.push({ role: "ai", text: "✅ Thanks! All fields collected. Ready to start interview." });
//       }
//     },
//     startInterview: (state) => {
//       state.status = "running";
//       state.questionIndex = 0;
//       state.responses = [];
//       state.chatHistory.push({ role: "ai", text: "Interview started." });
//     },
//     submitAnswer: (state, action) => {
//       state.responses.push(action.payload);
//       state.chatHistory.push({ role: "candidate", text: action.payload.a });
//       state.questionIndex += 1;
//       if (state.questionIndex >= 6) {
//         state.status = "finished";
//         state.chatHistory.push({ role: "ai", text: "✅ Interview finished. Thank you!" });
//       }
//     },
//     resetInterview: (state) => {
//       state.activeCandidate = { id: null, name: null, email: null, phone: null };
//       state.questionIndex = 0;
//       state.responses = [];
//       state.chatHistory = [];
//       state.status = "idle";
//     },
//   },
// });

// // ✅ finalizeInterview: saves candidate to dashboard
// export const finalizeInterview = () => (dispatch, getState) => {
//   const s = getState().interview;
//   const c = s.activeCandidate;
//   if (!c.id) return;

//   const scoredResponses = s.responses.map(r => {
//     const score = Math.min(10, Math.round(r.a.length / 20)); // crude 0–10
//     return { ...r, score };
//   });

//   const totalScore = scoredResponses.reduce((s, r) => s + r.score, 0);
//   const summary = `Interview complete. Score: ${totalScore}/60. ${scoredResponses.length} answers reviewed.`;

//   dispatch(
//     addCandidate({
//       id: c.id,
//       name: c.name,
//       email: c.email,
//       phone: c.phone,
//       score: totalScore,
//       summary,
//       responses: scoredResponses,
//     })
//   );
// };

// export const { setCandidateFromResume, collectField, startInterview, submitAnswer, resetInterview } =
//   interviewSlice.actions;

// export const questions = sampleQuestions;

// export default interviewSlice.reducer;
















import { createSlice, nanoid } from "@reduxjs/toolkit";
import { addCandidate } from "../candidates/candidateSlice";

const sampleQuestions = {
  easy: [
    "What is JSX in React?",
    "How do you include CSS in a React component?",
  ],
  medium: [
    "Explain how useEffect works with dependencies.",
    "How do you manage global state in a React/Node application?",
  ],
  hard: [
    "Explain React reconciliation.",
    "How would you optimize a Node.js server for high performance?",
  ],
};

const interviewSlice = createSlice({
  name: "interview",
  initialState: {
    activeCandidate: { id: null, name: null, email: null, phone: null },
    questionIndex: 0,
    responses: [],
    status: "idle", // idle | collecting | ready | running | finished
    chatHistory: [],
  },
  reducers: {
    setCandidateFromResume: (state, action) => {
      state.activeCandidate = {
        ...action.payload,
        id: nanoid(),
      };
      const missing = ["name", "email", "phone"].filter((f) => !action.payload[f]);
      state.status = missing.length ? "collecting" : "ready";
      state.chatHistory.push({ role: "system", text: "Resume uploaded." });
      if (missing.length) {
        state.chatHistory.push({
          role: "ai",
          text: `Missing fields: ${missing.join(", ")}. Please provide them.`,
        });
      } else {
        state.chatHistory.push({
          role: "ai",
          text: "All required details found ✅. Ready to start!",
        });
      }
    },
    collectField: (state, action) => {
      const { field, value } = action.payload;
      state.activeCandidate[field] = value;
      state.chatHistory.push({ role: "candidate", text: value });
      const missing = ["name", "email", "phone"].filter(
        (k) => !state.activeCandidate[k]
      );
      if (missing.length === 0) {
        state.status = "ready";
        state.chatHistory.push({
          role: "ai",
          text: "✅ Thanks! All details complete. Ready to start interview.",
        });
      }
    },
    startInterview: (state) => {
      state.status = "running";
      state.responses = [];
      state.questionIndex = 0;
      state.chatHistory.push({ role: "ai", text: "Interview started." });
    },
    submitAnswer: (state, action) => {
      state.responses.push(action.payload);
      state.chatHistory.push({ role: "candidate", text: action.payload.a });
      state.questionIndex += 1;
      if (state.questionIndex >= 6) {
        state.status = "finished";
        state.chatHistory.push({
          role: "ai",
          text: "✅ Interview finished. Thank you!",
        });
      }
    },
    resetInterview: (state) => {
      state.activeCandidate = { id: null, name: null, email: null, phone: null };
      state.questionIndex = 0;
      state.responses = [];
      state.chatHistory = [];
      state.status = "idle";
    },
  },
});

// ✅ Finalize candidate into dashboard list
export const finalizeInterview = () => (dispatch, getState) => {
  const s = getState().interview;
  const c = s.activeCandidate;
  if (!c.id) return;

  const scoredResponses = s.responses.map((r) => {
    const score = Math.min(10, Math.round(r.a.length / 15)); // crude scoring
    return { ...r, score };
  });
  const totalScore = scoredResponses.reduce((t, r) => t + r.score, 0);
  const summary = `Interview complete. Score: ${totalScore}/60. ${scoredResponses.length} answers reviewed.`;

  dispatch(
    addCandidate({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      score: totalScore,
      summary,
      responses: scoredResponses,
    })
  );
};

export const { setCandidateFromResume, collectField, startInterview, submitAnswer, resetInterview } =
  interviewSlice.actions;

export const questions = sampleQuestions;
export default interviewSlice.reducer;