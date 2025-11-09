const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Append user's message
  appendMessage('user', userMessage);
  input.value = '';

  // Append temporary "Thinking..." message
  const thinkingMsg = appendMessage('bot', 'Thinking...');

  try {
    // Send request to backend
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [{ role: 'user', text: userMessage }],
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    const aiReply = data.result?.trim();

    // Update bot message
    if (aiReply) {
      thinkingMsg.textContent = aiReply;
    } else {
      thinkingMsg.textContent = 'Sorry, no response received.';
    }
  } catch (err) {
    console.error('Error:', err);
    thinkingMsg.textContent = 'Failed to get response from server.';
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg; // return element so we can update it later
}