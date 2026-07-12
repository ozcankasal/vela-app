import { useState, useEffect } from 'react';
import { arrayMove } from '@dnd-kit/sortable';

const generateId = () => Math.random().toString(36).substr(2, 9);

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('vela-tasks');
      if (saved) {
        const parsed = JSON.parse(saved);
        const todayStr = new Date().toISOString().split('T')[0];
        
        // Automatic Rollover
        const rolledOver = parsed.map(t => {
          if (!t.completed && t.date !== 'someday' && t.date < todayStr) {
            return { ...t, date: todayStr };
          }
          return t;
        });
        
        return rolledOver;
      }
    } catch (e) {
      console.error("Failed to parse tasks from local storage", e);
    }
    // Default fallback
    return [];
  });

  useEffect(() => {
    localStorage.setItem('vela-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (dateStr) => {
    const newOrder = tasks.filter(t => t.date === dateStr).length;
    const newTask = {
      id: generateId(),
      date: dateStr,
      text: '',
      details: '',
      color: 'default',
      completed: false,
      order: newOrder
    };
    setTasks([...tasks, newTask]);
    return newTask;
  };

  const toggleTask = (id, completed) => {
    setTasks(tasks => tasks.map(t => t.id === id ? { ...t, completed } : t));
  };

  const saveTask = (updatedTask) => {
    if (!updatedTask.text.trim() && !updatedTask.details.trim()) {
      setTasks(tasks => tasks.filter(t => t.id !== updatedTask.id));
    } else {
      setTasks(tasks => tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks => tasks.filter(t => t.id !== taskId));
  };

  const moveTask = (activeId, overId, isOverAColumn) => {
    setTasks((prevTasks) => {
      const activeIndex = prevTasks.findIndex(t => t.id === activeId);
      if (activeIndex === -1) return prevTasks;
      
      const activeTaskItem = prevTasks[activeIndex];

      if (isOverAColumn) {
        const newDate = overId;
        if (activeTaskItem.date !== newDate) {
          const newTasks = [...prevTasks];
          newTasks[activeIndex] = { ...activeTaskItem, date: newDate, order: 999 };
          return newTasks;
        }
      } else {
        const overIndex = prevTasks.findIndex(t => t.id === overId);
        if (overIndex === -1) return prevTasks;
        
        const overTaskItem = prevTasks[overIndex];

        if (activeTaskItem.date !== overTaskItem.date) {
          const newTasks = [...prevTasks];
          newTasks[activeIndex] = { ...activeTaskItem, date: overTaskItem.date };
          return arrayMove(newTasks, activeIndex, overIndex);
        } else if (activeIndex !== overIndex) {
          return arrayMove(prevTasks, activeIndex, overIndex);
        }
      }
      return prevTasks;
    });
  };

  const getSortedTasks = (dateStr) => {
    const dayTasks = tasks.filter(t => t.date === dateStr);
    return dayTasks.sort((a, b) => {
      if (a.completed && !b.completed) return 1;
      if (!a.completed && b.completed) return -1;
      return 0;
    });
  };

  return {
    tasks,
    addTask,
    toggleTask,
    moveTask,
    saveTask,
    deleteTask,
    getSortedTasks,
    somedayTasks: getSortedTasks('someday')
  };
}
