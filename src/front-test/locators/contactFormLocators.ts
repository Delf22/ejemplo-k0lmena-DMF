export const ContactFormLocators = {
  // Inputs requeridos
  fullNameInput: 'input[id="Nombre completo"]',
  emailInput: 'input[id="Email"]',
  messageTextarea: 'textarea[id="Mensaje"]',

  // Opciones
  radioReasonOption: 'input[type="radio"]',
  termsCheckbox: 'input[type="checkbox"]',
  submitButton: '[data-qa="form-button-submit"]',

  // Mensajes de error por campo vacío o inválido
  nameError: 'input[id="Nombre completo"] + span, input[id="Nombre completo"] ~ div',
  emailError: 'input[id="Email"] + span, input[id="Email"] ~ div',
  messageError: 'textarea[id="Mensaje"] + span, textarea[id="Mensaje"] ~ div',

  // Mensaje de éxito visible tras envío exitoso
  successMessage: 'text=Gracias por su consulta',


};
