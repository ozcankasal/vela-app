import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { DayColumn } from './components/DayColumn';
import { SomedaySection } from './components/SomedaySection';
import { TaskModal } from './components/TaskModal';
import { useTasks } from './hooks/useTasks';

const getWeekDates = (date) => {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(date.setDate(diff));
  
  const week = [];
  for (let i = 0; i < 7; i++) {
    const nextDate = new Date(monday);
    nextDate.setDate(monday.getDate() + i);
    week.push(nextDate);
  }
  return week;
};

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const weekDates = getWeekDates(new Date(currentDate));
  const today = new Date();

  const {
    addTask,
    toggleTask,
    moveTask,
    saveTask,
    deleteTask,
    getSortedTasks,
    tasks
  } = useTasks();

  const [activeTask, setActiveTask] = useState(null); // for DragOverlay
  const [editingTask, setEditingTask] = useState(null); // for TaskModal

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleAddTask = (dateStr) => {
    const newTask = addTask(dateStr);
    setEditingTask(newTask);
  };

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveTask(tasks.find(t => t.id === active.id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;
    
    const isOverAColumn = over.data?.current?.sortable === undefined;
    moveTask(active.id, over.id, isOverAColumn);
  };

  const monthName = weekDates[0].toLocaleString('default', { month: 'long' });
  const yearName = weekDates[0].getFullYear();

  const somedayTasks = getSortedTasks('someday');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="month-title">{monthName} {yearName}</h1>
        <div className="week-nav">
          <button className="nav-btn" onClick={handleToday}>Today</button>
          <button className="nav-btn" onClick={handlePrevWeek}>&larr; Prev</button>
          <button className="nav-btn" onClick={handleNextWeek}>Next &rarr;</button>
        </div>
      </header>

      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <main className="week-grid">
          {weekDates.slice(0, 5).map((date) => {
            const dateStr = date.toISOString().split('T')[0];
            const isToday = date.toDateString() === today.toDateString();
            const dayTasks = getSortedTasks(dateStr);

            return (
              <DayColumn 
                key={dateStr}
                dateStr={dateStr}
                dateObj={date}
                isToday={isToday}
                tasks={dayTasks}
                onAddTask={handleAddTask}
                onToggleTask={toggleTask}
                onClickTask={setEditingTask}
              />
            );
          })}
          
          <div className="weekend-column">
            {weekDates.slice(5, 7).map((date) => {
              const dateStr = date.toISOString().split('T')[0];
              const isToday = date.toDateString() === today.toDateString();
              const dayTasks = getSortedTasks(dateStr);

              return (
                <DayColumn 
                  key={dateStr}
                  dateStr={dateStr}
                  dateObj={date}
                  isToday={isToday}
                  tasks={dayTasks}
                  onAddTask={handleAddTask}
                  onToggleTask={toggleTask}
                  onClickTask={setEditingTask}
                />
              );
            })}
          </div>
        </main>
        
        <SomedaySection 
          tasks={somedayTasks}
          onAddTask={handleAddTask}
          onToggleTask={toggleTask}
          onClickTask={setEditingTask}
        />
        
        <DragOverlay>
          {activeTask ? (
            <div className={`task-item ${activeTask.color && activeTask.color !== 'default' ? `color-${activeTask.color}` : ''}`} style={{ opacity: 0.8, cursor: 'grabbing', background: activeTask.color !== 'default' ? 'var(--color-' + activeTask.color + ')' : 'white', border: '1px solid #ddd', padding: '0.5rem', borderRadius: '4px' }}>
              <div className="task-content">
                <button className="task-complete-btn" style={{ opacity: 1 }}>✓</button>
                <div className="task-text">{activeTask.text}</div>
              </div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {editingTask && (
        <TaskModal 
          task={editingTask} 
          onClose={() => setEditingTask(null)}
          onSave={saveTask}
          onDelete={deleteTask}
        />
      )}
    </div>
  );
}

export default App;
