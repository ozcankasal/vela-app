import React, { useEffect, useRef, useState } from 'react';
import { RichTextEditor } from './RichTextEditor';
import './TaskModal.css';

const COLORS = [
  { id: 'default', label: 'Default', hex: 'transparent' },
  { id: 'yellow', label: 'Yellow', hex: 'var(--color-yellow)' },
  { id: 'blue', label: 'Blue', hex: 'var(--color-blue)' },
  { id: 'pink', label: 'Pink', hex: 'var(--color-pink)' },
  { id: 'green', label: 'Green', hex: 'var(--color-green)' },
  { id: 'purple', label: 'Purple', hex: 'var(--color-purple)' },
];

export function TaskModal({ task, onClose, onSave, onDelete }) {
  const titleRef = useRef(null);
  const [detailsHtml, setDetailsHtml] = useState(task.details || '');
  const [selectedColor, setSelectedColor] = useState(task.color || 'default');

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleDetailsChange = (html) => {
    setDetailsHtml(html);
  };

  const handleSave = () => {
    const updatedTask = {
      ...task,
      text: titleRef.current.value,
      details: detailsHtml,
      color: selectedColor
    };
    onSave(updatedTask);
    onClose();
  };

  const handleDelete = () => {
    onDelete(task.id);
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleSave();
    }
  };

  if (!task) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-top-actions">
          <button className="modal-delete" onClick={handleDelete} title="Delete Task">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
          <button className="modal-close" onClick={handleSave}>×</button>
        </div>
        
        <div className="modal-header-row">
          <input 
            ref={titleRef}
            className="modal-title-input" 
            defaultValue={task.text}
            placeholder="Task title..."
          />
          <div className="color-picker">
            {COLORS.map(c => (
              <button
                key={c.id}
                type="button"
                className={`color-swatch ${selectedColor === c.id ? 'selected' : ''}`}
                style={{ backgroundColor: c.id === 'default' ? '#fff' : c.hex }}
                onClick={() => setSelectedColor(c.id)}
                title={c.label}
              />
            ))}
          </div>
        </div>

        <div className="editor-container">
          <RichTextEditor content={detailsHtml} onChange={handleDetailsChange} />
        </div>
      </div>
    </div>
  );
}
