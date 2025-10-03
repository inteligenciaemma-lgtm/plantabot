// Chatbot PlantaBot - Burbuja flotante y ventana de chat
const chatBubble = document.createElement('div');
chatBubble.id = 'plantabot-bubble';
chatBubble.innerHTML = '<i class="bi bi-chat-dots"></i>';
document.body.appendChild(chatBubble);

const chatWindow = document.createElement('div');
chatWindow.id = 'plantabot-chat-window';
chatWindow.innerHTML = `
  <div class="chat-header">
    <span>PlantaBot</span>
    <button id="close-chat">&times;</button>
  </div>
  <div class="chat-body" id="chat-body"></div>
  <form id="chat-form">
    <input type="text" id="chat-input" placeholder="Escribe tu mensaje..." required />
    <button type="submit"><i class="bi bi-send"></i></button>
  </form>
`;
document.body.appendChild(chatWindow);

// Mostrar/Ocultar chat
chatBubble.onclick = () => {
  chatWindow.style.display = 'flex';
  chatBubble.style.display = 'none';
};
document.getElementById('close-chat').onclick = () => {
  chatWindow.style.display = 'none';
  chatBubble.style.display = 'flex';
};

// Enviar mensaje al webhook n8n
const chatForm = document.getElementById('chat-form');
const chatBody = document.getElementById('chat-body');
chatForm.onsubmit = async (e) => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  // Mostrar mensaje del usuario
  chatBody.innerHTML += `<div class='msg user'>${msg}</div>`;
  chatBody.scrollTop = chatBody.scrollHeight;
  input.value = '';

  // Llamar webhook de n8n
  chatBody.innerHTML += `<div class='msg bot'>Espera un momento...</div>`;
  chatBody.scrollTop = chatBody.scrollHeight;
  try {
    const res = await fetch('https://n8n.agentesia.cloud/webhook/eaebc82c-ff43-4a3e-b451-470246b49360', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mensaje: msg })
    });
    const data = await res.json();
    // Suponiendo que la respuesta tiene un campo "respuesta"
    document.querySelectorAll('.msg.bot').forEach(el => el.remove());
    chatBody.innerHTML += `<div class='msg bot'>${data.respuesta || '¡Gracias por tu mensaje!'}</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
  } catch (err) {
    document.querySelectorAll('.msg.bot').forEach(el => el.remove());
    chatBody.innerHTML += `<div class='msg bot error'>Hubo un error, intenta más tarde.</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
  }
};
