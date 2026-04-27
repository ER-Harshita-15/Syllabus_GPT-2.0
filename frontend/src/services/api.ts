import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Notes Generation API
export const generateNotes = async (data: {
  syllabus_text: string;
  subject?: string;
  use_pyq?: boolean;
  top_k?: number;
}) => {
  const response = await axiosInstance.post('/notes/generate', data);
  return response.data;
};

export const generateAndExportPDF = async (data: {
  syllabus_text: string;
  subject?: string;
  use_pyq?: boolean;
  top_k?: number;
  filename?: string;
  title?: string;
}) => {
  const response = await axiosInstance.post('/notes/generate-and-export/pdf', data, {
    responseType: 'blob',
  });
  return response.data;
};

// HyDE Generation API
export const generateHyDE = async (topic: string) => {
  const response = await axiosInstance.post('/hyde/generate', { topic });
  return response.data;
};

// Retrieval API
export const vectorSearch = async (query: string, top_k: number = 5) => {
  const response = await axiosInstance.post('/retrieve/query', {
    query,
    top_k,
  });
  return response.data;
};

export const getContext = async (data: {
  syllabus_text: string;
  subject?: string;
  use_pyq?: boolean;
  top_k?: number;
}) => {
  const response = await axiosInstance.post('/retrieve/context', data);
  return response.data;
};

// Parse Topics API
export const parseTopics = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosInstance.post('/parse/topics', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Upload API
export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosInstance.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export default axiosInstance;
