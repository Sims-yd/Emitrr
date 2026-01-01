import React from 'react';
import Node from './Node';

const WorkflowCanvas = ({ nodes, rootId, onAdd, onDelete, onEdit }) => {
    return (
        <div className="workflow-canvas">
            <Node
                id={rootId}
                nodes={nodes}
                onAdd={onAdd}
                onDelete={onDelete}
                onEdit={onEdit}
            />
        </div>
    );
};

export default WorkflowCanvas;
