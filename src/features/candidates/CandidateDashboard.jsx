// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { Table, Button, Modal, List, Typography, Space, Tag } from "antd";

// const { Title, Text } = Typography;

// export default function CandidateDashboard() {
//   const candidates = useSelector(s => s.candidates.list);
//   const [selected, setSelected] = useState(null);

//   const columns = [
//     { title: "Name", dataIndex: "name" },
//     { title: "Email", dataIndex: "email" },
//     { title: "Phone", dataIndex: "phone" },
//     { title: "Score", dataIndex: "score", sorter:(a,b)=>a.score-b.score },
//     {
//       title: "Actions",
//       render: (_, record) => (
//         <Button type="link" onClick={() => setSelected(record)}>View Details</Button>
//       ),
//     },
//   ];

//   return (
//     <>
//       <Table columns={columns} dataSource={candidates} rowKey="id" pagination={{ pageSize: 5 }} />

//       <Modal
//         open={!!selected}
//         title={`Candidate: ${selected?.name}`}
//         onCancel={() => setSelected(null)}
//         footer={null}
//         width={800}
//       >
//         {selected && (
//           <Space direction="vertical" style={{ width: "100%" }}>
//             <Text><b>Email:</b> {selected.email}</Text>
//             <Text><b>Phone:</b> {selected.phone}</Text>
//             <Text><b>Score:</b> {selected.score}</Text>
//             <Text><b>Summary:</b> {selected.summary}</Text>

//             <Title level={5}>Transcript</Title>
//             <List
//               bordered
//               dataSource={selected.responses || []}
//               renderItem={(item, idx) => (
//                 <List.Item>
//                   <Space direction="vertical">
//                     <Tag color={idx<2?"green":idx<4?"orange":"red"}>
//                       {idx<2?"Easy":idx<4?"Medium":"Hard"}
//                     </Tag>
//                     <Text strong>Q{idx+1}: {item.q}</Text>
//                     <Text type="secondary">Answer:</Text>
//                     <Text>{item.a}</Text>
//                     <Text type="secondary">AI Score:</Text>
//                     <Text>{item.score}</Text>
//                   </Space>
//                 </List.Item>
//               )}
//             />
//           </Space>
//         )}
//       </Modal>
//     </>
//   );
// }


//old

// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { Table, Button, Modal, List, Typography, Space, Tag } from "antd";

// const { Title, Text } = Typography;

// export default function CandidateDashboard() {
//   const candidates = useSelector((s) => s.candidates.list);
//   const [selected, setSelected] = useState(null);

//   const columns = [
//     { title: "Name", dataIndex: "name" },
//     { title: "Email", dataIndex: "email" },
//     { title: "Phone", dataIndex: "phone" },
//     { title: "Score", dataIndex: "score", sorter: (a, b) => a.score - b.score },
//     {
//       title: "Actions",
//       render: (_, record) => (
//         <Button type="link" onClick={() => setSelected(record)}>
//           View Details
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <>
//       <Table columns={columns} dataSource={candidates} rowKey="id" pagination={{ pageSize: 5 }} />

//       <Modal
//         open={!!selected}
//         title={`Candidate: ${selected?.name}`}
//         onCancel={() => setSelected(null)}
//         footer={null}
//         width={800}
//       >
//         {selected && (
//           <Space direction="vertical" style={{ width: "100%" }}>
//             <Text><b>Email:</b> {selected.email}</Text>
//             <Text><b>Phone:</b> {selected.phone}</Text>
//             <Text><b>Score:</b> {selected.score}</Text>
//             <Text><b>Summary:</b> {selected.summary}</Text>

//             <Title level={5}>Transcript</Title>
//             <List
//               bordered
//               dataSource={selected.responses || []}
//               renderItem={(item, idx) => (
//                 <List.Item>
//                   <Space direction="vertical">
//                     <Tag color={idx<2?"green":idx<4?"orange":"red"}>
//                       {idx<2?"Easy":idx<4?"Medium":"Hard"}
//                     </Tag>
//                     <Text strong>Q{idx+1}: {item.q}</Text>
//                     <Text type="secondary">Answer:</Text>
//                     <Text>{item.a}</Text>
//                     <Text type="secondary">AI Score:</Text>
//                     <Text>{item.score}</Text>
//                   </Space>
//                 </List.Item>
//               )}
//             />
//           </Space>
//         )}
//       </Modal>
//     </>
//   );
// }


import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Table, Button, Modal, List, Typography, Space, Tag, Popconfirm, message } from "antd";
import { clearCandidates } from "./candidateSlice";

const { Title, Text } = Typography;

export default function CandidateDashboard() {
  const candidates = useSelector((s) => s.candidates.list);
  const [selected, setSelected] = useState(null);
  const dispatch = useDispatch();

  const clearAll = () => {
    dispatch(clearCandidates());
    localStorage.clear(); // also clears persisted redux
    message.success("All candidate data cleared!");
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone", dataIndex: "phone" },
    { title: "Score", dataIndex: "score", sorter:(a,b)=>a.score-b.score },
    {
      title: "Actions",
      render: (_, record) => (
        <Button type="link" onClick={() => setSelected(record)}>View Details</Button>
      ),
    },
  ];

  return (
    <>
      <div style={{ marginBottom: 16, textAlign: "right" }}>
        <Popconfirm
          title="Clear all candidate data?"
          onConfirm={clearAll}
          okText="Yes"
          cancelText="No"
        >
          <Button danger>🗑 Clear All Data</Button>
        </Popconfirm>
      </div>

      <Table columns={columns} dataSource={candidates} rowKey="id" pagination={{ pageSize: 5 }} />

      <Modal
        open={!!selected}
        title={`Candidate: ${selected?.name}`}
        onCancel={() => setSelected(null)}
        footer={null}
        width={800}
      >
        {selected && (
          <Space direction="vertical" style={{ width: "100%" }}>
            <Text><b>Email:</b> {selected.email}</Text>
            <Text><b>Phone:</b> {selected.phone}</Text>
            <Text><b>Score:</b> {selected.score}</Text>
            <Text><b>Summary:</b> {selected.summary}</Text>

            <Title level={5}>Transcript</Title>
            <List
              bordered
              dataSource={selected.responses || []}
              renderItem={(item, idx) => (
                <List.Item>
                  <Space direction="vertical">
                    <Tag color={idx<2?"green":idx<4?"orange":"red"}>
                      {idx<2?"Easy":idx<4?"Medium":"Hard"}
                    </Tag>
                    <Text strong>Q{idx+1}: {item.q}</Text>
                    <Text type="secondary">Answer:</Text>
                    <Text>{item.a}</Text>
                    <Text type="secondary">AI Score: {item.score}</Text>
                  </Space>
                </List.Item>
              )}
            />
          </Space>
        )}
      </Modal>
    </>
  );
}