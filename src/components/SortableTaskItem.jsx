import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export function SortableTaskItem({ task, onToggle, onClick }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 100 : 'auto',
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`task-item ${task.completed ? 'completed' : ''} ${task.color && task.color !== 'default' ? `color-${task.color}` : ''}`}
    >
      <div className="task-content">
        <button 
          className="task-complete-btn" 
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id, !task.completed);
          }}
          title={task.completed ? "Mark as uncompleted" : "Mark as completed"}
        >
          ✓
        </button>
        <div 
          className="task-text" 
          {...attributes} 
          {...listeners} 
          onClick={(e) => {
            // Prevent opening modal if we're dragging
            if (!isDragging) onClick(task);
          }}
          style={{ cursor: 'grab' }}
        >
          {task.text || "Untitled Task"}
        </div>
      </div>
    </div>
  );
}
