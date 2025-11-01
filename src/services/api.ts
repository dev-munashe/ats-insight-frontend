import axios from 'axios';
import { AnalysisResult, ResumeAnalysisRequest } from '../types';

const API_BASE_URL = 'http://localhost:5076/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds for file uploads
});

export class ATSInsightAPI {
  static async analyzeResume(request: ResumeAnalysisRequest): Promise<AnalysisResult> {
    const formData = new FormData();
    formData.append('ResumeFile', request.resumeFile);
    formData.append('JobDescription', request.jobDescription);
    
    if (request.jobTitle) {
      formData.append('JobTitle', request.jobTitle);
    }
    
    if (request.companyName) {
      formData.append('CompanyName', request.companyName);
    }

    const response = await apiClient.post<AnalysisResult>(
      '/resumeanalysis/analyze',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  }

  static async getAnalysisHistory(page: number = 1, pageSize: number = 10): Promise<AnalysisResult[]> {
    const response = await apiClient.get<AnalysisResult[]>(
      `/resumeanalysis/history?page=${page}&pageSize=${pageSize}`
    );
    return response.data;
  }

  static async getAnalysisById(id: number): Promise<AnalysisResult> {
    const response = await apiClient.get<AnalysisResult>(`/resumeanalysis/${id}`);
    return response.data;
  }

  static async deleteAnalysis(id: number): Promise<void> {
    await apiClient.delete(`/resumeanalysis/${id}`);
  }

  static async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await apiClient.get('/health');
    return response.data;
  }
}