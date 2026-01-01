export const generateId = () => Math.random().toString(36).substr(2, 9);

export const INITIAL_STATE = {
    nodes: {
        "start-1": {
            id: "start-1",
            type: "start",
            label: "Start",
            children: []
        }
    },
    rootId: "start-1"
};

export const createNode = (type) => {
    return {
        id: generateId(),
        type,
        label: type.charAt(0).toUpperCase() + type.slice(1),
        children: []
    };
};

export const addNode = (state, parentId, type, childIndex = null) => {
    const newNode = createNode(type);
    const newNodes = { ...state.nodes };
    const parent = { ...newNodes[parentId] };
    newNodes[parentId] = parent;
    newNodes[newNode.id] = newNode;

    if (parent.type === 'branch') {
        // If adding to a branch, we expect childIndex to be 0 (True) or 1 (False)
        // If there's already a node there, insert: Parent -> New -> Old
        if (childIndex !== null) {
            const existingChildId = parent.children[childIndex];
            if (existingChildId) {
                newNode.children = [existingChildId];
            }
            // Ensure children array is large enough
            const newChildren = [...parent.children];
            // Fill gaps if any
            while (newChildren.length <= childIndex) newChildren.push(null);
            newChildren[childIndex] = newNode.id;
            parent.children = newChildren;
        }
    } else {
        // Start, Action, or inserting into a linear flow
        // If parent has a child, insert: Parent -> New -> Old
        if (parent.children.length > 0) {
            newNode.children = [...parent.children];
        }
        parent.children = [newNode.id];
    }

    return { ...state, nodes: newNodes };
};

export const deleteNode = (state, nodeId) => {
    if (nodeId === state.rootId) return state; // Cannot delete root

    const newNodes = { ...state.nodes };
    const nodeToDelete = newNodes[nodeId];
    if (!nodeToDelete) return state;

    // Find parent
    const parentId = Object.keys(newNodes).find(id =>
        newNodes[id].children && newNodes[id].children.includes(nodeId)
    );

    if (!parentId) return state;

    const parent = { ...newNodes[parentId] };
    newNodes[parentId] = parent;

    // Remove node from parent's children
    const childIndex = parent.children.indexOf(nodeId);

    // Reconnect children
    let childrenToAdopt = nodeToDelete.children ? nodeToDelete.children.filter(Boolean) : [];

    if (parent.type === 'branch') {
        // If deleting a node inside a branch leg, we replace it with its child (or first child)
        const newChildren = [...parent.children];
        newChildren[childIndex] = childrenToAdopt[0] || null;
        parent.children = newChildren;
    } else {
        // Parent is Start/Action
        // If deleted node was Branch, we take its first child (True path)
        // If deleted node was Action, we take its child
        parent.children = childrenToAdopt.length > 0 ? [childrenToAdopt[0]] : [];
    }

    delete newNodes[nodeId];

    return { ...state, nodes: newNodes };
};

export const updateNodeLabel = (state, nodeId, newLabel) => {
    const newNodes = { ...state.nodes };
    if (newNodes[nodeId]) {
        newNodes[nodeId] = { ...newNodes[nodeId], label: newLabel };
    }
    return { ...state, nodes: newNodes };
};
