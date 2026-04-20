export const initialData = {
  tasks: {
    'task-1': { id: 'task-1', content: 'Биринчи тапшырма (Сүйрөп көрүңүз)', tags: ['feature', 'high'] },
    'task-2': { id: 'task-2', content: 'Башка маанилүү тапшырма', tags: ['bug', 'medium'] },
    'task-3': { id: 'task-3', content: 'Архивге салууну тестирлөө', tags: ['low'] },
    'task-4': { id: 'task-4', content: 'Жаңы дизайн жасоо', tags: ['ui', 'high'] },
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'Жасалуучу (To do)',
      taskIds: ['task-1', 'task-2', 'task-3', 'task-4'],
    },
    'column-2': {
      id: 'column-2',
      title: 'Аткарылууда (In progress)',
      taskIds: [],
    },
    'column-3': {
      id: 'column-3',
      title: 'Текшерүү (Review)',
      taskIds: [],
    },
    'column-4': {
      id: 'column-4',
      title: 'Бүттү (Done)',
      taskIds: [],
    },
  },
  columnOrder: ['column-1', 'column-2', 'column-3', 'column-4'],
};
