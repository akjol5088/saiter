import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Search, Plus, Archive, ArchiveRestore, GripVertical } from 'lucide-react';
import { initialData } from '../utils/kanbanData';
import { useCinema } from '../context/CinemaContext';
import './Kanban.css';

// Helper component for creating unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

const KanbanCard = ({ task, index, onArchive }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`kanban-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
        >
          <div className="card-tags">
            {task.tags && task.tags.map(tag => (
              <span key={tag} className={`card-tag ${tag.toLowerCase()}`}>
                {tag}
              </span>
            ))}
          </div>
          <div className="card-content">
            {task.content}
          </div>
          <div className="card-actions">
            <button 
              className="card-action-btn" 
              onClick={() => onArchive(task.id)}
              title="Архивге салуу"
            >
              <Archive size={16} />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

const KanbanColumn = ({ column, tasks, onArchive, onAddTask }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskContent, setNewTaskContent] = useState('');
  const [newTaskTags, setNewTaskTags] = useState('');

  const handleAdd = () => {
    if (!newTaskContent.trim()) return;
    
    const tagsArray = newTaskTags
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t);
      
    onAddTask(column.id, newTaskContent, tagsArray);
    setNewTaskContent('');
    setNewTaskTags('');
    setIsAdding(false);
  };

  return (
    <div className="kanban-column glass-effect">
      <div className="column-title">
        {column.title}
        <span className="task-count">{tasks.length}</span>
      </div>
      
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`task-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
          >
            {tasks.map((task, index) => (
              <KanbanCard 
                key={task.id} 
                task={task} 
                index={index} 
                onArchive={onArchive} 
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="add-task-container">
        {isAdding ? (
          <div className="add-task-form">
            <textarea
              autoFocus
              className="add-task-input"
              placeholder="Тапшырма жазыңыз..."
              value={newTaskContent}
              onChange={(e) => setNewTaskContent(e.target.value)}
            />
            <input 
              type="text" 
              className="add-task-input" 
              placeholder="Тегдерди жазыңыз (үтүр менен)"
              style={{ minHeight: '35px', fontSize: '0.85rem' }}
              value={newTaskTags}
              onChange={(e) => setNewTaskTags(e.target.value)}
            />
            <div className="add-task-actions">
              <button className="btn-cancel" onClick={() => setIsAdding(false)}>Жокко чыгаруу</button>
              <button className="btn-primary" onClick={handleAdd}>Кошуу</button>
            </div>
          </div>
        ) : (
          <button className="add-task-btn" onClick={() => setIsAdding(true)}>
            <Plus size={18} /> Тапшырма кошуу
          </button>
        )}
      </div>
    </div>
  );
};

const Kanban = () => {
  const { t } = useCinema();
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('kanban_data');
    return saved ? JSON.parse(saved) : initialData;
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [archivedTasks, setArchivedTasks] = useState(() => {
    const saved = localStorage.getItem('kanban_archives');
    return saved ? JSON.parse(saved) : [];
  });
  const [showArchives, setShowArchives] = useState(false);

  useEffect(() => {
    localStorage.setItem('kanban_data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('kanban_archives', JSON.stringify(archivedTasks));
  }, [archivedTasks]);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = data.columns[source.droppableId];
    const finishColumn = data.columns[destination.droppableId];

    // Moving within the same column
    if (startColumn === finishColumn) {
      const newTaskIds = Array.from(startColumn.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...startColumn,
        taskIds: newTaskIds,
      };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });
      return;
    }

    // Moving from one column to another
    const startTaskIds = Array.from(startColumn.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = {
      ...startColumn,
      taskIds: startTaskIds,
    };

    const finishTaskIds = Array.from(finishColumn.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = {
      ...finishColumn,
      taskIds: finishTaskIds,
    };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    });
  };

  const handleAddTask = (columnId, content, tags) => {
    const newTaskId = `task-${generateId()}`;
    const newTask = {
      id: newTaskId,
      content,
      tags
    };

    const column = data.columns[columnId];
    const newTaskIds = Array.from(column.taskIds);
    newTaskIds.push(newTaskId);

    setData({
      ...data,
      tasks: {
        ...data.tasks,
        [newTaskId]: newTask,
      },
      columns: {
        ...data.columns,
        [columnId]: {
          ...column,
          taskIds: newTaskIds,
        },
      },
    });
  };

  const handleArchiveTask = (taskId) => {
    const task = data.tasks[taskId];
    setArchivedTasks([...archivedTasks, task]);

    const newColumns = { ...data.columns };
    // Remove from whichever column it was in
    for (const colId in newColumns) {
      newColumns[colId] = {
        ...newColumns[colId],
        taskIds: newColumns[colId].taskIds.filter(id => id !== taskId)
      };
    }

    const newTasks = { ...data.tasks };
    delete newTasks[taskId];

    setData({
      ...data,
      tasks: newTasks,
      columns: newColumns
    });
  };

  const handleRestoreTask = (task) => {
    // Put back into the first column
    const firstColId = data.columnOrder[0];
    const column = data.columns[firstColId];
    
    setData({
      ...data,
      tasks: {
        ...data.tasks,
        [task.id]: task
      },
      columns: {
        ...data.columns,
        [firstColId]: {
          ...column,
          taskIds: [...column.taskIds, task.id]
        }
      }
    });

    setArchivedTasks(archivedTasks.filter(t => t.id !== task.id));
  };

  // Filter logic
  const getFilteredTasks = (taskIds) => {
    let filteredIds = taskIds;
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filteredIds = taskIds.filter(id => {
        const task = data.tasks[id];
        if (!task) return false;
        
        const hasTagMatch = task.tags && task.tags.some(tag => tag.toLowerCase().includes(q));
        const hasContentMatch = task.content.toLowerCase().includes(q);
        return hasTagMatch || hasContentMatch;
      });
    }
    
    return filteredIds.map(id => data.tasks[id]).filter(Boolean);
  };

  return (
    <div className="container kanban-container fade-in">
      <div className="kanban-header">
        <div>
          <h1 className="kanban-title text-gradient">Канбан Тапшырмалар</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Долбоорлорду башкаруу үчүн Trello клону</p>
        </div>
        
        <div className="kanban-controls">
          <div className="search-wrapper" style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              className="kanban-search" 
              placeholder="Тег же аты боюнча издөө..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '2.2rem' }}
            />
          </div>
          <button 
            className="btn-primary" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            onClick={() => setShowArchives(!showArchives)}
          >
            <Archive size={18} /> 
            {showArchives ? 'Архивди жабуу' : `Архив (${archivedTasks.length})`}
          </button>
        </div>
      </div>

      {showArchives && (
        <div className="archives-panel fade-in">
          <h3><ArchiveRestore size={20} /> Архивделген тапшырмалар</h3>
          {archivedTasks.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>Архив бош.</p>
          ) : (
            <div className="archives-list">
              {archivedTasks.map(task => (
                <div key={task.id} className="archive-item">
                  <div className="archive-content">
                    {task.content}
                  </div>
                  <button className="btn-restore" onClick={() => handleRestoreTask(task)}>
                    Калыбына келтирүү
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {data.columnOrder.map(columnId => {
            const column = data.columns[columnId];
            const tasks = getFilteredTasks(column.taskIds);
            
            return (
              <KanbanColumn 
                key={column.id} 
                column={column} 
                tasks={tasks} 
                onArchive={handleArchiveTask}
                onAddTask={handleAddTask}
              />
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
};

export default Kanban;
