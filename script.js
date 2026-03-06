const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => observer.observe(element));

const form = document.getElementById('lead-form');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    feedback.textContent = 'Por favor, revise os campos obrigatórios antes de enviar.';
    feedback.classList.add('error');
    form.reportValidity();
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Enviando...';
  feedback.textContent = '';
  feedback.classList.remove('error');

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: {
        Accept: 'application/json'
      },
      body: new FormData(form)
    });

    if (!response.ok) {
      throw new Error('Falha no envio');
    }

    form.reset();
    document.getElementById('mensagem').value =
      'Olá, gostaria de receber mais informações sobre a cota de consórcio.';
    feedback.textContent =
      'Mensagem enviada com sucesso. Obrigado pelo contato — retorno em breve com os detalhes.';
  } catch (error) {
    feedback.textContent =
      'Não foi possível concluir o envio agora. Se preferir, fale diretamente pelo WhatsApp.';
    feedback.classList.add('error');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Enviar informações';
  }
});
