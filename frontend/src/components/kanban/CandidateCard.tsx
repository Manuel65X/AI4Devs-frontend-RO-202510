import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Card } from 'react-bootstrap';
import './Kanban.css';

interface Candidate {
    id: number;
    fullName: string;
    averageScore: number;
    currentInterviewStep: string;
    applicationId: number;
}

interface CandidateCardProps {
    candidate: Candidate;
    index: number;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, index }) => {
    return (
        <Draggable draggableId={String(candidate.id)} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                        ...provided.draggableProps.style,
                        marginBottom: '1rem',
                    }}
                >
                    <Card
                        className={`shadow-sm border-0 candidate-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
                    >
                        <Card.Body className="p-3">
                            <h6 className="mb-2 font-weight-bold text-dark">{candidate.fullName}</h6>
                            <div className="d-flex align-items-center justify-content-between">
                                <small className="text-muted">Avg. Score</small>
                                <div className="d-flex align-items-center">
                                    <span
                                        className={`badge rounded-pill ${candidate.averageScore >= 4 ? 'bg-success' : candidate.averageScore >= 2.5 ? 'bg-warning' : 'bg-danger'}`}
                                        style={{ fontSize: '0.85em', padding: '0.4em 0.8em' }}
                                    >
                                        {candidate.averageScore ? candidate.averageScore.toFixed(1) : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </div>
            )}
        </Draggable>
    );
};

export default CandidateCard;
