// api.js

// 🚨 IMPORTANTE: Reemplaza con la URL base de tu API en Render.
const API_BASE_URL = 'https://stayloop-api.onrender.com';

// 🚨 AJUSTA ESTO: Si tu backend usa app.use('/api', ...), debe ser '/api'.
const API_PREFIX = ''; 

// Función para construir la URL completa
const buildUrl = (path) => `${API_BASE_URL}${API_PREFIX}${path}`;

/**
 * Función central para manejar peticiones Fetch.
 */
const apiClient = async (path, options = {}) => {
  const url = buildUrl(path);
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  let data;
  try {
    data = await response.json();
  } catch (e) {
    // Maneja respuestas vacías o no JSON (ej. código 204 o 200 con cuerpo vacío)
    data = { message: response.statusText || 'Respuesta vacía del servidor' };
  }

  if (response.ok) {
    return data;
  } else {
    const errorMessage = data.message || `Error del servidor (${response.status})`;
    console.error(`Error en la ruta ${path}:`, data); 
    throw new Error(errorMessage);
  }
};

// =============================================================
// 1. AUTENTICACIÓN
// =============================================================

/**
 * Función para iniciar sesión (Login). Endpoint: POST /auth/login
 */
export const loginUser = (email, password) => {
  return apiClient('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

/**
 * Función para registrar un nuevo usuario. Endpoint: POST /auth/register
 */
export const registerUser = (name, email, password) => {
  return apiClient('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
};

// =============================================================
// 2. HOTELES (Públicas)
// =============================================================

export const getAllHotels = () => {
    // 🚨 CORRECCIÓN CLAVE: Usamos '/hotels/getall' (PLURAL)
    return apiClient('/hotels/getall');
};

export const getHotelImageUrl = (hotelId) => {
    // Si tu ruta de portada usa el singular, la dejamos igual
    return `${API_BASE_URL}/hotel/portada/${hotelId}`; 
};

// =============================================================
// 3. USUARIOS (Protegidas)
// =============================================================

export const getUsers = (token) => {
  return apiClient('/users/getall', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
};