export const validateEmail = (email) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);

export const validatePassword = (password) => typeof password === 'string' && password.length >= 8;

export const validateRegisterForm = ({ nombre, correo, password, confirmPassword }) => {
  const errors = {};

  if (!nombre?.trim()) errors.nombre = 'El nombre es obligatorio.';
  if (!correo?.trim()) errors.correo = 'El correo es obligatorio.';
  if (correo && !validateEmail(correo)) errors.correo = 'Ingresa un correo válido.';
  if (!validatePassword(password)) errors.password = 'La contraseña debe tener al menos 8 caracteres.';
  if (password !== confirmPassword) errors.confirmPassword = 'Las contraseñas no coinciden.';

  return errors;
};

export const validateLoginForm = ({ correo, password }) => {
  const errors = {};
  if (!correo?.trim()) errors.correo = 'El correo es obligatorio.';
  if (correo && !validateEmail(correo)) errors.correo = 'Ingresa un correo válido.';
  if (!password) errors.password = 'La contraseña es obligatoria.';
  return errors;
};

export const validateIncidentForm = ({ tipo, descripcion, imageFile, ubicacionTexto }) => {
  const errors = {};
  if (!tipo) errors.tipo = 'Selecciona un tipo de incidente.';
  if (!descripcion?.trim() || descripcion.trim().length < 20) {
    errors.descripcion = 'La descripción debe tener mínimo 20 caracteres.';
  }
  if (!imageFile) errors.imageFile = 'La fotografía es obligatoria.';
  if (!ubicacionTexto?.trim()) errors.ubicacionTexto = 'Selecciona o escribe una ubicación.';
  return errors;
};