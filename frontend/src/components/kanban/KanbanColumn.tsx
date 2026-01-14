import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import CandidateCard from './CandidateCard';
import './Kanban.css';

interface Candidate {
    id: number;
    fullName: string;
    averageScore: number;
    currentInterviewStep: string;
    applicationId: number;
}

interface InterviewStep {
    id: number;
    name: string;
    orderIndex: number;
}

interface KanbanColumnProps {
    step: InterviewStep;
    candidates: Candidate[];
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ step, candidates }) => {
    return (
        <div className="kanban-column h-100 d-flex flex-column">
            <div className="column-header mb-3 p-3 rounded-top text-white fw-bold shadow-sm d-flex justify-content-between align-items-center">
                <span>{step.name}</span>
                <span className="badge bg-white text-primary rounded-pill">{candidates.length}</span>
            </div>
            <Droppable droppableId={step.name}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`column-droppable flex-grow-1 rounded-bottom p-2 ${snapshot.isDraggingOver ? 'bg-light-blue' : 'bg-light'}`}
                        style={{
                            minHeight: '150px',
                            backgroundColor: '#f8f9fc',
                            transition: 'background-color 0.2s ease',
                            border: '1px solid #e3e6f0'
                        }}
                    >
                        {candidates.map((candidate, index) => (
                            <CandidateCard key={candidate.id} candidate={candidate} index={index} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};

export default KanbanColumn;
