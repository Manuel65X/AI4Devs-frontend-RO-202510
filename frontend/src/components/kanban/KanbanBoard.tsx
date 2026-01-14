import React from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Row, Col } from 'react-bootstrap';
import KanbanColumn from './KanbanColumn';
import { InterviewStep, Candidate } from '../../services/kanbanService';
import './Kanban.css';

interface KanbanBoardProps {
    steps: InterviewStep[];
    candidates: Candidate[];
    onDragEnd: (result: DropResult) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ steps, candidates, onDragEnd }) => {
    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="kanban-board-container w-100">
                <Row className="h-100 g-4">
                    {steps.map((step) => {
                        const stepCandidates = candidates.filter(c => c.currentInterviewStep === step.name);
                        return (
                            <Col
                                key={step.id}
                                xs={12}
                                md={4}
                                lg={3}
                                className="d-flex flex-column"
                            >
                                <KanbanColumn step={step} candidates={stepCandidates} />
                            </Col>
                        );
                    })}
                </Row>
            </div>
        </DragDropContext>
    );
};

export default KanbanBoard;
