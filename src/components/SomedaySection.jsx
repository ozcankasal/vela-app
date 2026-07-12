import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableTaskItem } from './SortableTaskItem';

export function SomedaySection({ tasks, onAddTask, onToggleTask, onClickTask }) {
  const { setNodeRef } = useDroppable({
    id: 'someday',
  });

  const activeTaskCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="someday-section">
      <div className="someday-header">
        <h2 className="someday-title">Someday / Maybe</h2>
        {activeTaskCount > 0 && (
          <div className="someday-count">
            {activeTaskCount} {activeTaskCount === 1 ? 'task' : 'tasks'}
          </div>
        )}
      </div>

      <div className="someday-task-list" ref={setNodeRef}>
        <SortableContext 
          items={tasks.map(t => t.id)} 
          strategy={horizontalListSortingStrategy}
        >
          {tasks.map(task => (
            <SortableTaskItem 
              key={task.id} 
              task={task} 
              onToggle={onToggleTask} 
              onClick={onClickTask} 
            />
          ))}
        </SortableContext>

        {/* Add new task button */}
        <div 
          className="task-item someday-add-task" 
          style={{ opacity: 0.5, cursor: 'pointer' }}
          onClick={() => onAddTask('someday')}
        >
          <div className="task-content">
            <div className="task-text">+ Add task</div>
          </div>
        </div>
      </div>
    </div>
  );
}
