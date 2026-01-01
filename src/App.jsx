import { useEffect } from 'react'
import WorkflowCanvas from './components/WorkflowCanvas'
import { INITIAL_STATE, addNode, deleteNode, updateNodeLabel } from './utils/workflowHelpers'
import { useUndoRedo } from './hooks/useUndoRedo'

function App() {
    const [workflow, setWorkflow, undo, redo, canUndo, canRedo] = useUndoRedo(INITIAL_STATE);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'z') {
                    e.preventDefault();
                    if (e.shiftKey) {
                        redo();
                    } else {
                        undo();
                    }
                } else if (e.key === 'y') {
                    e.preventDefault();
                    redo();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [undo, redo]);

    const handleAddNode = (parentId, type, childIndex) => {
        // We pass the *current* workflow state to the helper, which returns the *new* state
        // Then we pass that new state to setWorkflow (which pushes to history)
        const newState = addNode(workflow, parentId, type, childIndex);
        setWorkflow(newState);
    };

    const handleDeleteNode = (nodeId) => {
        const newState = deleteNode(workflow, nodeId);
        setWorkflow(newState);
    };

    const handleEditNode = (nodeId, newLabel) => {
        const newState = updateNodeLabel(workflow, nodeId, newLabel);
        setWorkflow(newState);
    };

    const handleSave = () => {
        console.log(JSON.stringify(workflow, null, 2));
        alert('Workflow JSON logged to console!');
    };

    return (
        <div className="app">
            <h1>Workflow Builder</h1>
            <div className="toolbar" style={{ marginBottom: '20px', textAlign: 'center', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button
                    onClick={undo}
                    disabled={!canUndo}
                    style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        background: canUndo ? '#555' : '#333',
                        color: canUndo ? 'white' : '#777',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: canUndo ? 'pointer' : 'not-allowed'
                    }}
                >
                    ↶ Undo
                </button>
                <button
                    onClick={redo}
                    disabled={!canRedo}
                    style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        background: canRedo ? '#555' : '#333',
                        color: canRedo ? 'white' : '#777',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: canRedo ? 'pointer' : 'not-allowed'
                    }}
                >
                    ↷ Redo
                </button>
                <div style={{ width: '20px' }}></div>
                <button
                    onClick={handleSave}
                    style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        background: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Save Workflow
                </button>
            </div>
            <WorkflowCanvas
                nodes={workflow.nodes}
                rootId={workflow.rootId}
                onAdd={handleAddNode}
                onDelete={handleDeleteNode}
                onEdit={handleEditNode}
            />
        </div>
    )
}

export default App
