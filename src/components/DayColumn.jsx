import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableTaskItem } from './SortableTaskItem';

export function DayColumn({ dateStr, dateObj, isToday, tasks, onAddTask, onToggleTask, onClickTask }) {
  const { setNodeRef } = useDroppable({
    id: dateStr,
  });

  const activeTaskCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="day-column">
      <div className="day-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="day-name">{dateObj.toLocaleString('default', { weekday: 'short' })}</div>
          {activeTaskCount > 0 && (
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {activeTaskCount} {activeTaskCount === 1 ? 'task' : 'tasks'}
            </div>
          )}
        </div>
        <div className={`day-date ${isToday ? 'today' : ''}`}>{dateObj.getDate()}</div>
      </div>
      
      <div className="task-list" ref={setNodeRef}>
        <SortableContext 
          items={tasks.map(t => t.id)} 
          strategy={verticalListSortingStrategy}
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
          className="task-item" 
          style={{ opacity: 0.5, cursor: 'pointer' }}
          onClick={() => onAddTask(dateStr)}
        >
          <div className="task-content">
            <div className="task-text">+ Add task</div>
          </div>
        </div>
      </div>
    </div>
  );
}
