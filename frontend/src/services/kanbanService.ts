import axios from 'axios';

const API_URL = 'http://localhost:3010';

export interface InterviewStep {
    id: number;
    name: string;
    orderIndex: number;
}

export interface InterviewFlow {
    id: number;
    description: string;
    interviewSteps: InterviewStep[];
}

export interface PositionData {
    positionName: string;
    interviewFlow: InterviewFlow;
}

export interface Candidate {
    id: number;
    fullName: string;
    currentInterviewStep: string;
    averageScore: number;
    applicationId: number;
}

export const fetchPositionInterviewFlow = async (positionId: string): Promise<PositionData> => {
    const response = await axios.get(`${API_URL}/position/${positionId}/interviewflow`);
    return response.data;
};

export const fetchPositionCandidates = async (positionId: string): Promise<Candidate[]> => {
    const response = await axios.get(`${API_URL}/position/${positionId}/candidates`);
    return Array.isArray(response.data) ? response.data : [];
};

export const updateCandidateStage = async (candidateId: number, applicationId: number, newStageId: number): Promise<void> => {
    await axios.put(`${API_URL}/candidates/${candidateId}/stage`, {
        applicationId: String(applicationId),
        currentInterviewStep: String(newStageId)
    });
};
