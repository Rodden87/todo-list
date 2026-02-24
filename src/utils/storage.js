/**
 * Utilidades para persistir tareas en localStorage
 * Key utilizado para guardar las tareas
 */
const STORAGE_KEY = 'todo-list-tasks';

/**
 * Obtiene las tareas guardadas desde localStorage
 * @returns {Array} Array de tareas o array vacío si no hay datos
 */
export const getTasksFromStorage = () => {
  try {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
  } catch (error) {
    console.error('Error al leer tareas:', error);
    return [];
  }
};

/**
 * Guarda las tareas en localStorage
 * @param {Array} tasks - Array de tareas a guardar
 */
export const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error al guardar tareas:', error);
  }
};
