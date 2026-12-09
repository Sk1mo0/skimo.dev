/** Valida los campos antes de preparar el borrador de correo. No envía datos. */
export function validateContact({ name, email, subject, message }) {
    const errors = {};
    if (name.trim().length < 2) errors.name = 'Escribe tu nombre (mínimo 2 caracteres).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Escribe un correo válido.';
    if (subject.trim().length < 3) errors.subject = 'Escribe un asunto de al menos 3 caracteres.';
    if (message.trim().length < 10) errors.message = 'Escribe un mensaje de al menos 10 caracteres.';
    return errors;
}
