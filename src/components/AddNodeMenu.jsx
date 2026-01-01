import React, { useState } from 'react';

const AddNodeMenu = ({ onAdd }) => {
    const [isOpen, setIsOpen] = useState(false);

    if (!isOpen) {
        return (
            <button
                className="add-btn-trigger"
                onClick={() => setIsOpen(true)}
                title="Add Node"
            >
                +
            </button>
        );
    }

    return (
        <div className="add-menu">
            <div className="add-menu-options">
                <button onClick={() => { onAdd('action'); setIsOpen(false); }}>Action</button>
                <button onClick={() => { onAdd('branch'); setIsOpen(false); }}>Branch</button>
                <button onClick={() => { onAdd('end'); setIsOpen(false); }}>End</button>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>Cancel</button>
        </div>
    );
};

export default AddNodeMenu;
