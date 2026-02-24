/**
 * Genera un ID único para cada tarea
 * @returns {string} UUID-style identifier
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Formatea una fecha para mostrar de manera legible
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} Fecha formateada (ej: "24 feb. 2025")
 */
export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
