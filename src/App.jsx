import { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilters from './components/TaskFilters';
import { getTasksFromStorage, saveTasksToStorage } from './utils/storage';
import { generateId } from './utils/helpers';

// Filtros posibles
const FILTERS = {
  ALL: 'all',
  COMPLETED: 'completed',
  PENDING: 'pending',
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Cargar tareas desde localStorage al montar
  useEffect(() => {
    const stored = getTasksFromStorage();
    setTasks(stored);
    setHasLoaded(true);
  }, []);

  // Guardar tareas en localStorage cuando cambien (tras la carga inicial)
  useEffect(() => {
    if (hasLoaded) {
      saveTasksToStorage(tasks);
    }
  }, [tasks, hasLoaded]);

  // Filtrar tareas según el filtro activo
  const filteredTasks = tasks.filter((task) => {
    if (filter === FILTERS.COMPLETED) return task.completed;
    if (filter === FILTERS.PENDING) return !task.completed;
    return true;
  });

  // Contadores
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;

  // Crear o actualizar tarea
  const handleSubmit = useCallback((taskData) => {
    if (taskData.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...taskData } : t))
      );
      setTaskToEdit(null);
    } else {
      const newTask = {
        id: generateId(),
        title: taskData.title,
        description: taskData.description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  }, []);

  // Marcar como completada o pendiente
  const handleToggle = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }, []);

  // Eliminar tarea
  const handleDelete = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Iniciar edición
  const handleEdit = useCallback((task) => {
    setTaskToEdit(task);
  }, []);

  // Cancelar edición
  const handleCancelEdit = useCallback(() => {
    setTaskToEdit(null);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            To-Do List
          </h1>
          <p className="mt-2 text-gray-500">
            Organiza tus tareas de forma simple y elegante
          </p>
        </header>

        {/* Formulario de nueva tarea / edición */}
        <TaskForm
          onSubmit={handleSubmit}
          taskToEdit={taskToEdit}
          onCancel={handleCancelEdit}
        />

        {/* Filtros y contador */}
        {tasks.length > 0 && (
          <div className="mb-4">
            <TaskFilters
              activeFilter={filter}
              onFilterChange={setFilter}
              total={tasks.length}
              completed={completedCount}
              pending={pendingCount}
            />
          </div>
        )}

        {/* Lista de tareas */}
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
