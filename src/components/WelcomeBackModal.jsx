import React from "react";
import { Modal } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { resetInterview } from "../features/interview/interviewSlice";

export default function WelcomeBackModal() {
  const dispatch = useDispatch();
  const { status } = useSelector((s) => s.interview);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (status !== "idle" && status !== "finished") {
      setOpen(true);
    }
  }, [status]);

  const handleNew = () => {
    dispatch(resetInterview());
    setOpen(false);
  };

  const handleResume = () => {
    setOpen(false);
  };

  return (
    <Modal
      open={open}
      title="Welcome Back"
      footer={null}
      closable={false}
      centered
    >
      <p>You have an unfinished interview. Do you want to resume or start over?</p>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
        <button onClick={handleNew} className="ant-btn ant-btn-dangerous">Start Over</button>
        <button onClick={handleResume} className="ant-btn ant-btn-primary">Resume</button>
      </div>
    </Modal>
  );
}