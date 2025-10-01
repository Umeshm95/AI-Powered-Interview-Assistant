// import React from 'react';
// import { Tabs } from 'antd';
// // import InterviewChat from './features/interview/InterviewChat';
// // import CandidateDashboard from './features/candidates/CandidateDashboard';

// import InterviewChat from "./features/interview/InterviewChat";
// import CandidateDashboard from "./features/candidates/CandidateDashboard.jsx";

// export default function App() {
//   return (
//     <Tabs
//       items={[
//         { label: 'Interviewee', key: '1', children: <InterviewChat /> },
//         { label: 'Interviewer', key: '2', children: <CandidateDashboard /> },
//       ]}
//     />
//   );
// // }
import React from "react";
import { Tabs } from "antd";
import InterviewChat from "./features/interview/InterviewChat";
import CandidateDashboard from "./features/candidates/CandidateDashboard.jsx";

export default function App() {
  return (
    <Tabs
      items={[
        { label: "Interviewee", key: "1", children: <InterviewChat /> },
        { label: "Interviewer", key: "2", children: <CandidateDashboard /> },
      ]}
    />
  );
}