import React, { useState } from 'react';
import AddNodeMenu from './AddNodeMenu';

const Node = ({ id, nodes, onAdd, onDelete, onEdit }) => {
    const node = nodes[id];
    const [isEditing, setIsEditing] = useState(false);
    const [editLabel, setEditLabel] = useState(node?.label || '');

    if (!node) return null;

    const handleSaveEdit = () => {
        onEdit(id, editLabel);
        setIsEditing(false);
    };

    const isBranch = node.type === 'branch';

    return (
        <div className="node-wrapper">
            <div className={`node-card ${node.type}`}>
                {isEditing ? (
                    <div className="edit-mode">
                        <input
                            value={editLabel}
                            onChange={(e) => setEditLabel(e.target.value)}
                            autoFocus
                            className="edit-input"
                        />
                        <button onClick={handleSaveEdit} className="save-btn">✓</button>
                    </div>
                ) : (
                    <div className="node-content">
                        <div className="node-label">{node.label}</div>
                        <div className="node-actions">
                            <button onClick={() => setIsEditing(true)} className="icon-btn" title="Edit">✎</button>
                            {node.type !== 'start' && (
                                <button onClick={() => onDelete(id)} className="icon-btn delete-btn" title="Delete">🗑</button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Add Button Logic - displayed below the node */}
            {!isBranch && node.type !== 'end' && (
                <div className="add-connector">
                    <AddNodeMenu onAdd={(type) => onAdd(id, type)} />
                </div>
            )}

            {/* Children Rendering */}
            <div className={`node-children ${isBranch ? 'branch-children' : 'single-child'}`}>
                {isBranch ? (
                    <>
                        {/* True Branch */}
                        <div className="branch-leg">
                            <div className="branch-label">True</div>
                            <div className="add-connector">
                                <AddNodeMenu onAdd={(type) => onAdd(id, type, 0)} />
                            </div>
                            {node.children[0] && (
                                <Node
                                    id={node.children[0]}
                                    nodes={nodes}
                                    onAdd={onAdd}
                                    onDelete={onDelete}
                                    onEdit={onEdit}
                                />
                            )}
                        </div>

                        {/* False Branch */}
                        <div className="branch-leg">
                            <div className="branch-label">False</div>
                            <div className="add-connector">
                                <AddNodeMenu onAdd={(type) => onAdd(id, type, 1)} />
                            </div>
                            {node.children[1] && (
                                <Node
                                    id={node.children[1]}
                                    nodes={nodes}
                                    onAdd={onAdd}
                                    onDelete={onDelete}
                                    onEdit={onEdit}
                                />
                            )}
                        </div>
                    </>
                ) : (
                    // Single child for Start/Action
                    node.children[0] && (
                        <Node
                            id={node.children[0]}
                            nodes={nodes}
                            onAdd={onAdd}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    )
                )}
            </div>
        </div>
    );
};

export default Node;
