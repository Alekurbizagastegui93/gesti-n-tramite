class TramiteIA {
  constructor() {
    this.apiKey = null;
    this.codeKey = "GEMINI-PRO-VISION-2025-YAU";
    this.initChatbot();
    this.loadConfig();
  }

  async loadConfig() {
    try {
      const response = await fetch('/api/config');
      const config = await response.json();
      if (config.codeKey) {
        this.codeKey = config.codeKey;
      }
    } catch (error) {
      console.error('Error cargando configuración:', error);
    }
  }

  initChatbot() {
    // Verificar que no se haya inicializado ya
    if (document.getElementById('ia-chatbot')) {
      return;
    }

    const chatHTML = `
      <div id="ia-chatbot" class="ia-chatbot">
        <div class="chat-header">
          <div style="width:40px;height:40px;background:#003366;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;font-size:0.9rem;">IA</div>
          <strong>Trámite IA - Asistente Virtual</strong>
          <button id="closeChat">×</button>
        </div>
        <div id="chatMessages" class="chat-messages"></div>
        <div class="chat-input">
          <input type="text" id="userInput" placeholder="Pregúntame cómo tramitar..." />
          <button id="sendMsg">Enviar</button>
        </div>
      </div>
      <button id="openChatbot" class="ia-float-btn">
        <i class="fas fa-robot"></i>
      </button>
    `;

    document.body.insertAdjacentHTML('beforeend', chatHTML);

    // Esperar a que el DOM esté listo
    setTimeout(() => {
      const openBtn = document.getElementById('openChatbot');
      const closeBtn = document.getElementById('closeChat');
      const sendBtn = document.getElementById('sendMsg');
      const userInput = document.getElementById('userInput');

      if (openBtn) openBtn.onclick = () => this.toggleChat(true);
      if (closeBtn) closeBtn.onclick = () => this.toggleChat(false);
      if (sendBtn) sendBtn.onclick = () => this.sendMessage();
      if (userInput) {
        userInput.onkeypress = (e) => {
          if (e.key === 'Enter') {
            this.sendMessage();
          }
        };
      }

      this.addMessage("¡Hola! Soy tu asistente de trámites. ¿En qué te ayudo hoy?", "bot");
    }, 100);
  }

  toggleChat(show) {
    document.getElementById('ia-chatbot').style.display = show ? 'flex' : 'none';
    document.getElementById('openChatbot').style.display = show ? 'none' : 'block';
  }

  addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    div.innerHTML = `<p>${text}</p>`;
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
      chatMessages.appendChild(div);
      div.scrollIntoView({ behavior: 'smooth' });
    }
    return div; // Retornar para poder eliminarlo después
  }

  async sendMessage() {
    const input = document.getElementById('userInput');
    const msg = input.value.trim();
    if (!msg) return;

    this.addMessage(msg, "user");
    input.value = "";

    const typingMsg = this.addMessage("Escribiendo...", "bot typing");

    try {
      // Llamada al endpoint proxy del servidor
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          codeKey: this.codeKey
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al comunicarse con el servidor');
      }

      const data = await response.json();
      const botReply = data.reply || 'Lo siento, no pude procesar tu mensaje.';

      // Elimina mensaje de "escribiendo"
      typingMsg.remove();
      this.addMessage(botReply, "bot");

      // Ejecuta acciones automáticas
      this.executeAction(botReply);
    } catch (error) {
      console.error('Error enviando mensaje:', error);
      typingMsg.remove();
      
      // Mensaje de error más descriptivo
      let errorMessage = 'Lo siento, ocurrió un error. Por favor, intenta de nuevo más tarde.';
      
      if (error.message && error.message.includes('API Key')) {
        errorMessage = '⚠️ El chatbot no está configurado correctamente. Por favor, contacta al administrador del sistema.';
      } else if (error.message && error.message.includes('Código clave')) {
        errorMessage = '⚠️ Error de autenticación. Por favor, recarga la página.';
      }
      
      this.addMessage(errorMessage, "bot");
    }
  }

  executeAction(reply) {
    // Llenado automático
    if (reply.includes("licencia de construcción")) {
      document.getElementById('tipo').value = "licencia_construccion";
      this.guideTo("#tipo", "Selecciona aquí el tipo de trámite");
    }
    if (reply.includes("DNI")) {
      this.guideTo("#archivos", "Sube tu DNI escaneado aquí");
    }
  }

  // GUÍA VISUAL CON FLECHAS
  guideTo(selector, text) {
    // Elimina guía anterior
    document.querySelectorAll('.ia-guide').forEach(el => el.remove());

    const el = document.querySelector(selector);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const guide = document.createElement('div');
    guide.className = 'ia-guide';
    guide.innerHTML = `
      <div class="ia-arrow"></div>
      <div class="ia-tooltip">${text}</div>
    `;
    guide.style.top = `${rect.top + window.scrollY - 50}px`;
    guide.style.left = `${rect.left + window.scrollX + rect.width/2}px`;
    document.body.appendChild(guide);

    // Animación
    setTimeout(() => guide.classList.add('show'), 100);
    setTimeout(() => guide.remove(), 8000);
  }
}

// Iniciar IA cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new TramiteIA();
  });
} else {
  new TramiteIA();
}