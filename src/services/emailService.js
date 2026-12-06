import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID_ES = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_ES;
const TEMPLATE_ID_EN = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_EN;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const enviarSolicitudEvaluacion = async (datosFormulario, idioma = 'es') => {
  const codigoReferencia = `SOL-${Date.now().toString().slice(-6)}`;

  const templateId = idioma === 'en' ? TEMPLATE_ID_EN : TEMPLATE_ID_ES;

  const templateParams = {
    user_name: datosFormulario.fullName?.trim() || '',
    user_email: datosFormulario.email?.trim() || '',
    user_phone: datosFormulario.phone?.trim() || '',
    tratamiento: datosFormulario.treatment || '',
    horario: datosFormulario.timeSlot || '',
    codigo_referencia: codigoReferencia,
  };

  await emailjs.send(SERVICE_ID, templateId, templateParams, PUBLIC_KEY);
  return codigoReferencia;
};
