const $ = (s) => document.querySelector(s);
const messages = $("#messages");
const welcome = $("#welcome");
const form = $("#chatForm");
const input = $("#promptInput");
const modeSelect = $("#modeSelect");
let history = [];

function addMessage(role, content) {
  welcome.style.display = "none";
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "msg-avatar";
  avatar.textContent = role === "user" ? "U" : "N";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = content;
  row.append(avatar, bubble);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
  return bubble;
}

async function sendMessage(message) {
  if (!message.trim()) return;
  addMessage("user", message);
  const previous = history.slice();
  history.push({ role: "user", content: message });
  const answerBubble = addMessage("assistant", "NEXORA sedang berpikir…");
  const send = $(".send-btn");
  send.disabled = true;
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, mode: modeSelect.value, history: previous })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request gagal.");
    answerBubble.textContent = data.reply;
    history.push({ role: "assistant", content: data.reply });
    if (data.demo) answerBubble.textContent += "\n\n[DEMO MODE]";
  } catch (err) {
    answerBubble.textContent = `Terjadi kendala: ${err.message}`;
  } finally {
    send.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  input.value = "";
  sendMessage(message);
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    form.requestSubmit();
  }
});
document.querySelectorAll(".quick-card").forEach(card => {
  card.addEventListener("click", () => {
    input.value = card.dataset.prompt;
    input.focus();
  });
});
$("#newChat").addEventListener("click", () => {
  history = [];
  messages.replaceChildren();
  welcome.style.display = "";
  $("#sidebar").classList.remove("open");
});
$("#menuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    const image = btn.dataset.view === "image";
    $("#chatView").classList.toggle("active", !image);
    $("#imageView").classList.toggle("active", image);
    $("#sidebar").classList.remove("open");
  });
});

$("#imageForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const prompt = $("#imagePrompt").value.trim();
  if (!prompt) return;
  const button = e.currentTarget.querySelector("button");
  const result = $("#imageResult");
  button.disabled = true;
  button.textContent = "Generating…";
  result.innerHTML = '<div class="image-placeholder">✦<span>NEXORA sedang membuat gambar…</span></div>';
  try {
    const response = await fetch("/api/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Generasi gambar gagal.");
    if (data.demo) {
      result.innerHTML = `<div class="image-placeholder">◇<span>${data.message}</span></div>`;
    } else {
      const img = document.createElement("img");
      img.src = data.image;
      img.alt = prompt;
      result.replaceChildren(img);
    }
  } catch (err) {
    result.innerHTML = `<div class="error">${err.message}</div>`;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Generate image <b>↗</b>';
  }
});

fetch("/api/health").then(r => r.json()).then(data => {
  $("#sideStatus").textContent = data.configured ? "AI provider connected" : "Demo mode · API not set";
}).catch(() => {
  $("#sideStatus").textContent = "Server unavailable";
});
