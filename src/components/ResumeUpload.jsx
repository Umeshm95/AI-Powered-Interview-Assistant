import React from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { setCandidateFromResume } from '../features/interview/interviewSlice';

import { extractResumeData } from "../features/resume/resumeUtils";

export default function ResumeUpload() {
  const dispatch = useDispatch();

  const beforeUpload = async (file) => {
    // ✅ validate type
    const ok =
      file.type.includes('pdf') ||
      file.type.includes('officedocument') ||
      file.type.includes('text');
    if (!ok) {
      message.error('Only PDF, DOCX or TXT files are allowed.');
      return Upload.LIST_IGNORE;
    }

    try {
      const data = await extractResumeData(file);

      // ✅ always dispatch, even if fields are missing
      dispatch(setCandidateFromResume(data || { name: null, email: null, phone: null }));
      message.success('Resume uploaded. If details are missing, bot will ask for them.');

    } catch (err) {
      console.error("Resume processing failed:", err);
      // ✅ still dispatch with nulls so bot prompts user
      dispatch(setCandidateFromResume({ name: null, email: null, phone: null }));
      message.warning('Could not parse resume text. Please enter your details manually in chat.');
    }

    return false; // prevent auto upload
  };

  return (
    <Upload beforeUpload={beforeUpload} showUploadList={false} multiple={false}>
      <Button icon={<UploadOutlined />}>Upload Resume</Button>
    </Upload>
  );
}