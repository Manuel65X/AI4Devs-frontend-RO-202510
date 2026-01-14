import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import { DropResult } from '@hello-pangea/dnd';
import KanbanBoard from './kanban/KanbanBoard';
import {
    fetchPositionInterviewFlow,
    fetchPositionCandidates,
    updateCandidateStage,
    InterviewStep,
    Candidate
} from '../services/kanbanService';

const PositionKanban: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [positionName, setPositionName] = useState<string>('');
    const [steps, setSteps] = useState<InterviewStep[]>([]);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        const loadData = async () => {
            try {
                setLoading(true);
                const flowData = await fetchPositionInterviewFlow(id);

                // Get flow and candidates in parallel for speed if needed, but sequential is safer for error handling context
                const candidatesData = await fetchPositionCandidates(id);

                console.log('Flow Data:', flowData);
                console.log('Candidates Data:', candidatesData);

                setPositionName(flowData.positionName);

                // Sort steps by orderIndex
                if (flowData.interviewFlow && flowData.interviewFlow.interviewSteps) {
                    const sortedSteps = flowData.interviewFlow.interviewSteps.sort((a, b) => a.orderIndex - b.orderIndex);
                    setSteps(sortedSteps);
                }

                setCandidates(candidatesData);
            } catch (err: any) {
                setError(`Error retrieving data: ${err.message || 'Unknown error'}`);
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    const handleDragEnd = async (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        // If dropped in the same place
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        const candidateId = Number(draggableId);
        const candidate = candidates.find(c => c.id === candidateId);
        if (!candidate) return;

        // Optimistic Update
        const originalCandidates = [...candidates];
        const newCandidates = candidates.map(c =>
            c.id === candidateId
                ? { ...c, currentInterviewStep: destination.droppableId }
                : c
        );
        setCandidates(newCandidates);

        // If generic reorder within same column, no API call needed based on requirements
        if (source.droppableId === destination.droppableId) {
            return;
        }

        // Identify new stage ID
        const newStep = steps.find(s => s.name === destination.droppableId);
        if (!newStep) {
            // Revert if invalid step
            setCandidates(originalCandidates);
            return;
        }

        try {
            await updateCandidateStage(candidateId, candidate.applicationId, newStep.id);
        } catch (err) {
            console.error('Failed to update stage', err);
            // Revert on error
            setCandidates(originalCandidates);
            alert('Failed to update candidate stage. Changes reverted.');
        }
    };

    if (loading) {
        return (
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger" onClose={() => setError(null)} dismissible>
                    {error}
                </Alert>
                <Button variant="outline-secondary" onClick={() => navigate('/positions')}>
                    &larr; Back to Positions
                </Button>
            </Container>
        );
    }

    return (
        <div className="position-kanban-page bg-light min-vh-100 d-flex flex-column">
            {/* Header Section */}
            <div className="bg-white shadow-sm border-bottom sticky-top z-3">
                <Container fluid className="py-3 px-4 d-flex align-items-center">
                    <Button
                        variant="link"
                        className="text-decoration-none text-secondary p-0 me-3 d-flex align-items-center"
                        onClick={() => navigate('/positions')}
                        style={{ fontSize: '1.5rem', lineHeight: 1 }}
                        aria-label="Back to positions"
                    >
                        &larr;
                    </Button>
                    <div>
                        <h4 className="m-0 text-dark fw-bold">{positionName}</h4>
                        <small className="text-muted">Candidate Pipeline</small>
                    </div>
                </Container>
            </div>

            <div className="flex-grow-1 p-4 overflow-hidden">
                <KanbanBoard
                    steps={steps}
                    candidates={candidates}
                    onDragEnd={handleDragEnd}
                />
            </div>
        </div>
    );
};

export default PositionKanban;
