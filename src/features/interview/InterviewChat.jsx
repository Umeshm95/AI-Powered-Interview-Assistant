// // import React, { useState, useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import {
// //   submitAnswer,
// //   startInterview,
// //   collectField,
// //   questions,
// //   finalizeInterview,
// // } from "./interviewSlice";
// // import Timer from "../../components/Timer.jsx";
// // import { Input, Button, Card, Typography, Space, Divider, Tag } from "antd";
// // import { nanoid } from "nanoid";
// // import ResumeUpload from "../../components/ResumeUpload.jsx";

// // const { Title, Text } = Typography;
// // const { TextArea } = Input;

// // const difficulty = ["easy", "easy", "medium", "medium", "hard", "hard"];
// // const timers = { easy: 20, medium: 60, hard: 120 };

// // export default function InterviewChat() {
// //   const dispatch = useDispatch();
// //   const { activeCandidate, status, chatHistory, questionIndex } = useSelector(s => s.interview);
// //   const [input, setInput] = useState("");

// //   // Save candidate after interview
// //   useEffect(() => {
// //     if (status === "finished") {
// //       dispatch(finalizeInterview());
// //     }
// //   }, [status, dispatch]);

// //   const handleCollect = () => {
// //     const text = input.trim();
// //     if (!text) return;

// //     const parts = text.split(/[\s,;]+/);
// //     let name = null, email = null, phone = null;

// //     parts.forEach(p => {
// //       if (/@/.test(p)) email = p;
// //       else if (/\d{10}/.test(p)) phone = p;
// //       else if (p.length > 1) name = p;
// //     });

// //     if (name) dispatch(collectField({ field: "name", value: name }));
// //     if (email) dispatch(collectField({ field: "email", value: email }));
// //     if (phone) dispatch(collectField({ field: "phone", value: phone }));
// //     setInput("");
// //   };

// //   const handleAnswer = () => {
// //     const currentQ = questions[difficulty[questionIndex]][questionIndex % 2];
// //     dispatch(submitAnswer({ q: currentQ, a: input || "(No answer)", id: nanoid() }));
// //     setInput("");
// //   };

// //   return (
// //     <div className="app-container">
// //       {/* Candidate Info */}
// //       {activeCandidate?.name && (
// //         <Card style={{ marginBottom: 20 }} bordered={false}>
// //           <Space direction="vertical">
// //             <Title level={4}>👤 {activeCandidate.name}</Title>
// //             {activeCandidate.email && <Text type="secondary">{activeCandidate.email}</Text>}
// //             {activeCandidate.phone && <Text type="secondary">{activeCandidate.phone}</Text>}
// //           </Space>
// //         </Card>
// //       )}

// //       <Card>
// //         <Title level={4}>Interviewee Chat</Title>
// //         <Divider />

// //         {status === "idle" && (
// //           <div style={{ textAlign: "center", padding: 20 }}>
// //             <ResumeUpload />
// //           </div>
// //         )}

// //         {/* Chat history */}
// //         <div style={{ maxHeight: 300, overflowY: "auto", padding: 10, background: "#fafafa", borderRadius: 8, marginBottom: 16 }}>
// //           {chatHistory.map((m, i) => (
// //             <div key={i} style={{
// //               display: "flex", justifyContent: m.role === "ai" ? "flex-start" : "flex-end",
// //               marginBottom: 8,
// //             }}>
// //               <div style={{
// //                 background: m.role === "ai" ? "#f0f0f0" : "#1890ff",
// //                 color: m.role === "ai" ? "black" : "white",
// //                 padding: "8px 14px", borderRadius: 16, maxWidth: "70%",
// //               }}>
// //                 {m.text}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {status === "collecting" && (
// //           <Space direction="vertical" style={{ width: "100%" }}>
// //             <TextArea
// //               rows={2}
// //               value={input}
// //               onChange={(e) => setInput(e.target.value)}
// //               placeholder="Enter Name, Email, Phone (comma/space separated ok)"
// //             />
// //             <Button type="primary" block onClick={handleCollect}>Submit Info</Button>
// //           </Space>
// //         )}

// //         {status === "ready" && (
// //           <Button type="primary" block onClick={() => dispatch(startInterview())}>
// //             🚀 Start Interview
// //           </Button>
// //         )}

// //         {status === "running" && (
// //           <div style={{ marginTop: 20 }}>
// //             <Title level={5}>
// //               Question {questionIndex + 1}/6{" "}
// //               <Tag color={difficulty[questionIndex]==="easy"?"green":difficulty[questionIndex]==="medium"?"orange":"red"}>
// //                 {difficulty[questionIndex]}
// //               </Tag>
// //             </Title>
// //             <p style={{ fontSize: 16, fontWeight: 500 }}>
// //               {questions[difficulty[questionIndex]][questionIndex % 2]}
// //             </p>
// //             <Timer seconds={timers[difficulty[questionIndex]]} onExpire={handleAnswer} />
// //             <Space direction="vertical" style={{ width: "100%" }}>
// //               <TextArea rows={3} value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Type answer..." />
// //               <Button type="primary" block onClick={handleAnswer}>Submit Answer</Button>
// //             </Space>
// //           </div>
// //         )}

// //         {status === "finished" && (
// //           <div style={{ textAlign:"center", marginTop: 20 }}>
// //             <Title level={4}>✅ Interview complete!</Title>
// //             <p>Thank you, <b>{activeCandidate?.name || "Candidate"}</b></p>
// //           </div>
// //         )}
// //       </Card>
// //     </div>
// //   );
// // }










// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   submitAnswer,
//   startInterview,
//   collectField,
//   questions,
//   finalizeInterview,
// } from "./interviewSlice";
// import Timer from "../../components/Timer.jsx";
// import { Input, Button, Card, Typography, Space, Divider, Tag } from "antd";
// import { nanoid } from "nanoid";
// import ResumeUpload from "../../components/ResumeUpload.jsx";

// const { Title, Text } = Typography;
// const { TextArea } = Input;

// const difficulty = ["easy", "easy", "medium", "medium", "hard", "hard"];
// const timers = { easy: 20, medium: 60, hard: 120 };

// export default function InterviewChat() {
//   const dispatch = useDispatch();
//   const { activeCandidate, status, chatHistory, questionIndex } = useSelector(
//     (s) => s.interview
//   );
//   const [input, setInput] = useState("");

//   useEffect(() => {
//     if (status === "finished") {
//       dispatch(finalizeInterview());
//     }
//   }, [status, dispatch]);

//   const handleCollect = () => {
//     const parts = input.trim().split(/[\s,;]+/);
//     let name = null,
//       email = null,
//       phone = null;
//     parts.forEach((p) => {
//       if (/@/.test(p)) email = p;
//       else if (/\d{10}/.test(p)) phone = p;
//       else if (p.length > 1) name = p;
//     });
//     if (name) dispatch(collectField({ field: "name", value: name }));
//     if (email) dispatch(collectField({ field: "email", value: email }));
//     if (phone) dispatch(collectField({ field: "phone", value: phone }));
//     setInput("");
//   };

//   const handleAnswer = () => {
//     const currentQ = questions[difficulty[questionIndex]][questionIndex % 2];
//     dispatch(
//       submitAnswer({
//         q: currentQ,
//         a: input || "(No answer)",
//         id: nanoid(),
//       })
//     );
//     setInput("");
//   };

//   return (
//     <div className="app-container">
//       {activeCandidate?.name && (
//         <Card style={{ marginBottom: 20 }}>
//           <Space direction="vertical">
//             <Title level={4}>👤 {activeCandidate.name}</Title>
//             {activeCandidate.email && <Text type="secondary">{activeCandidate.email}</Text>}
//             {activeCandidate.phone && <Text type="secondary">{activeCandidate.phone}</Text>}
//           </Space>
//         </Card>
//       )}

//       <Card>
//         <Title level={4}>Interviewee Chat</Title>
//         <Divider />

//         {status === "idle" && (
//           <div style={{ textAlign: "center" }}>
//             <ResumeUpload />
//           </div>
//         )}

//         <div style={{ maxHeight: 280, overflowY: "auto", marginBottom: 15, padding: 10, background: "#fafafa" }}>
//           {chatHistory.map((m, i) => (
//             <div
//               key={i}
//               style={{
//                 display: "flex",
//                 justifyContent: m.role === "ai" ? "flex-start" : "flex-end",
//                 marginBottom: 8,
//               }}
//             >
//               <div
//                 style={{
//                   background: m.role === "ai" ? "#f0f0f0" : "#1890ff",
//                   color: m.role === "ai" ? "black" : "white",
//                   padding: "8px 14px",
//                   borderRadius: 16,
//                   maxWidth: "70%",
//                 }}
//               >
//                 {m.text}
//               </div>
//             </div>
//           ))}
//         </div>

//         {status === "collecting" && (
//           <Space direction="vertical" style={{ width: "100%" }}>
//             <TextArea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Enter your name, email, phone (comma or space separated)"
//               rows={2}
//             />
//             <Button type="primary" block onClick={handleCollect}>
//               Submit Info
//             </Button>
//           </Space>
//         )}

//         {status === "ready" && (
//           <Button type="primary" block onClick={() => dispatch(startInterview())}>
//             🚀 Start Interview
//           </Button>
//         )}

//         {status === "running" && (
//           <>
//             <Title level={5}>
//               Question {questionIndex + 1}/6{" "}
//               <Tag color={difficulty[questionIndex]==="easy"?"green":difficulty[questionIndex]==="medium"?"orange":"red"}>
//                 {difficulty[questionIndex]}
//               </Tag>
//             </Title>
//             <p>{questions[difficulty[questionIndex]][questionIndex % 2]}</p>
//             <Timer
//               seconds={timers[difficulty[questionIndex]]}
//               onExpire={handleAnswer}
//             />
//             <Space direction="vertical" style={{ width: "100%" }}>
//               <TextArea value={input} onChange={(e)=>setInput(e.target.value)} rows={3} placeholder="Type your answer..." />
//               <Button type="primary" block onClick={handleAnswer}>
//                 Submit Answer
//               </Button>
//             </Space>
//           </>
//         )}

//         {status === "finished" && (
//           <div style={{ textAlign: "center", marginTop: 20 }}>
//             <Title level={4}>✅ Interview Complete!</Title>
//             <p>Thank you <b>{activeCandidate?.name || "Candidate"}</b></p>
//           </div>
//         )}
//       </Card>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  submitAnswer, startInterview, collectField,
  questions, finalizeInterview
} from "./interviewSlice";
import Timer from "../../components/Timer.jsx";
import { Input, Button, Card, Typography, Space, Divider, Tag } from "antd";
import { nanoid } from "nanoid";
import ResumeUpload from "../../components/ResumeUpload.jsx";
import WelcomeBackModal from "../../components/WelcomeBackModal";

const { Title, Text } = Typography;
const { TextArea } = Input;

const difficulty = ["easy","easy","medium","medium","hard","hard"];
const timers = { easy:20, medium:60, hard:120 };

export default function InterviewChat() {
  const dispatch = useDispatch();
  const { activeCandidate, status, chatHistory, questionIndex } = useSelector(s => s.interview);
  const [input,setInput] = useState("");

  useEffect(()=> {
    if(status==="finished"){ dispatch(finalizeInterview()); }
  }, [status,dispatch]);

  const handleCollect=()=>{
    const parts=input.trim().split(/[\s,;]+/);
    let n=null,e=null,p=null;
    parts.forEach(v=>{
      if(/@/.test(v)) e=v;
      else if(/\d{10}/.test(v)) p=v;
      else if(v.length>1) n=v;
    });
    if(n) dispatch(collectField({field:"name", value:n}));
    if(e) dispatch(collectField({field:"email", value:e}));
    if(p) dispatch(collectField({field:"phone", value:p}));
    setInput("");
  };

  const handleAnswer=()=>{
    const q=questions[difficulty[questionIndex]][questionIndex%2];
    dispatch(submitAnswer({q,a:input||"(No answer)",id:nanoid()}));
    setInput("");
  };

  return(
    <div className="app-container">
      <WelcomeBackModal/>

      {activeCandidate?.name && (
        <Card style={{marginBottom:20}}>
          <Space direction="vertical">
            <Title level={4}>👤 {activeCandidate.name}</Title>
            {activeCandidate.email && <Text type="secondary">{activeCandidate.email}</Text>}
            {activeCandidate.phone && <Text type="secondary">{activeCandidate.phone}</Text>}
          </Space>
        </Card>
      )}

      <Card>
        <Title level={4}>Interviewee Chat</Title>
        <Divider/>

        {status==="idle" && (
          <div style={{textAlign:"center",padding:20}}>
            <ResumeUpload/>
          </div>
        )}

        {/* Chat bubbles */}
        <div style={{maxHeight:280,overflowY:"auto",marginBottom:15,padding:10,background:"#fafafa",borderRadius:8}}>
          {chatHistory.map((m,i)=>(
            <div key={i} style={{
              display:"flex",justifyContent:m.role==="ai"?"flex-start":"flex-end",marginBottom:8
            }}>
              <div style={{
                background:m.role==="ai"?"#f0f0f0":"#1890ff",
                color:m.role==="ai"?"black":"white",
                padding:"8px 14px",borderRadius:16,maxWidth:"70%"
              }}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {status==="collecting" && (
          <Space direction="vertical" style={{width:"100%"}}>
            <TextArea value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter name,email,phone" rows={2}/>
            <Button type="primary" block onClick={handleCollect}>Submit Info</Button>
          </Space>
        )}

        {status==="ready" && (
          <Button type="primary" block onClick={()=>dispatch(startInterview())}>🚀 Start Interview</Button>
        )}

        {status==="running" && (
          <div>
            <Title level={5}>
              Question {questionIndex+1}/6{" "}
              <Tag color={difficulty[questionIndex]==="easy"?"green":difficulty[questionIndex]==="medium"?"orange":"red"}>
                {difficulty[questionIndex]}
              </Tag>
            </Title>
            <p>{questions[difficulty[questionIndex]][questionIndex%2]}</p>
            <Timer seconds={timers[difficulty[questionIndex]]} onExpire={handleAnswer}/>
            <Space direction="vertical" style={{width:"100%"}}>
              <TextArea rows={3} value={input} onChange={e=>setInput(e.target.value)} placeholder="Type answer..."/>
              <Button type="primary" block onClick={handleAnswer}>Submit Answer</Button>
            </Space>
          </div>
        )}

        {status==="finished" && (
          <div style={{textAlign:"center",marginTop:20}}>
            <Title level={4}>✅ Interview Complete!</Title>
            <p>Thank you, <b>{activeCandidate?.name||"Candidate"}</b></p>
          </div>
        )}
      </Card>
    </div>
  );
}