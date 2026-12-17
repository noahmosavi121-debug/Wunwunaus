(() => {
  const shell = document.getElementById("ai-shell");
  const msgBox = document.getElementById("ai-messages");
  const emptyEl = document.getElementById("ai-empty");
  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");
  const histList = document.getElementById("ai-history-list");
  const modelSel = document.getElementById("ai-model-select");
  const previewPane = document.getElementById("ai-preview-pane");
  const previewFrame = document.getElementById("ai-preview-frame");
  const togglePreviewBtn = document.getElementById("ai-toggle-preview");

  let mode = "chat";
  let chats = [];
  let activeId = null;
  let lastHtmlPreview = "";

  try {
    chats = JSON.parse(localStorage.getItem("nh-ai-chats") || "[]");
  } catch {
    chats = [];
  }

  function saveChats() {
    localStorage.setItem("nh-ai-chats", JSON.stringify(chats.slice(0, 25)));
  }

  function currentChat() {
    let c = chats.find((x) => x.id === activeId);
    if (!c) {
      c = { id: Date.now().toString(36), title: "New Chat", messages: [] };
      chats.unshift(c);
      activeId = c.id;
      saveChats();
    }
    return c;
  }

  function extractHtml(text) {
    const m = text.match(/```(?:html)?\s*([\s\S]*?<(?:\!doctype|html|body|div|style|script)[\s\S]*?)```/i);
    return m ? m[1].trim() : null;
  }

  function openPreview(html) {
    lastHtmlPreview = html;
    previewPane.classList.remove("hidden");
    shell.classList.add("with-preview");
    togglePreviewBtn.classList.remove("hidden");
    previewFrame.srcdoc = html;
  }

  function closePreview() {
    previewPane.classList.add("hidden");
    shell.classList.remove("with-preview");
  }

  function escapeHtml(s) {
    return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  }

  function formatReply(text) {
    return escapeHtml(text).replace(/```([\w-]*)\n?([\s\S]*?)```/g, (_, _lang, code) => `<pre><code>${code}</code></pre>`);
  }

  function renderHistory() {
    histList.innerHTML = "";
    for (const c of chats) {
      const row = document.createElement("div");
      row.className = `ai-hist-item ${c.id === activeId ? "active" : ""}`;
      row.innerHTML = `<span class="ai-hist-title"></span><button type="button" class="ai-hist-del" title="Delete">✕</button>`;
      row.querySelector(".ai-hist-title").textContent = c.title;
      row.addEventListener("click", (e) => {
        if (e.target.closest(".ai-hist-del")) return;
        activeId = c.id;
        renderHistory();
        renderMessages();
      });
      row.querySelector(".ai-hist-del").addEventListener("click", () => {
        chats = chats.filter((x) => x.id !== c.id);
        if (activeId === c.id) activeId = chats[0]?.id || null;
        saveChats();
        renderHistory();
        renderMessages();
      });
      histList.appendChild(row);
    }
  }

  function renderMessages() {
    const c = chats.find((x) => x.id === activeId);
    msgBox.querySelectorAll(".ai-msg").forEach((n) => n.remove());
    if (!c || !c.messages.length) {
      emptyEl.classList.remove("hidden");
      return;
    }
    emptyEl.classList.add("hidden");
    for (const m of c.messages) {
      const div = document.createElement("div");
      div.className = `ai-msg ${m.role === "user" ? "user" : "bot"}`;
      if (m.role === "user") {
        div.textContent = m.content;
      } else {
        div.innerHTML = formatReply(m.content);
        const html = extractHtml(m.content);
        if (html) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "ai-preview-launch";
          btn.innerHTML = `<i class="fa-solid fa-play"></i> Live Preview`;
          btn.addEventListener("click", () => openPreview(html));
          div.appendChild(document.createElement("br"));
          div.appendChild(btn);
        }
      }
      msgBox.appendChild(div);
    }
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  async function sendPrompt(rawText) {
    const text = rawText.trim();
    if (!text) return;
    const c = currentChat();
    if (!c.messages.length) c.title = text.slice(0, 32);
    c.messages.push({ role: "user", content: text });
    saveChats();
    renderHistory();
    renderMessages();

    const thinking = document.createElement("div");
    thinking.className = "ai-msg bot";
    thinking.textContent = "⚛️ Thinking...";
    msgBox.appendChild(thinking);
    msgBox.scrollTop = msgBox.scrollHeight;

    try {
      const res = await fetch(window.hydrogenApiUrl ? window.hydrogenApiUrl("/api/ai") : "/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: c.messages.slice(-12),
          model: modelSel.value,
          mode,
          apiKey: localStorage.getItem("nh-ai-key") || "",
          endpoint: localStorage.getItem("nh-ai-endpoint") || "",
        }),
      });
      const data = await res.json();
      thinking.remove();
      const reply = data.reply || data.error || "Sorry, AI is temporarily busy. Try again!";
      c.messages.push({ role: "assistant", content: reply });
      saveChats();
      renderMessages();
      const html = extractHtml(reply);
      if (html) openPreview(html);
    } catch {
      thinking.textContent = "⚠️ Network error reaching AI. Try again in a moment!";
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    sendPrompt(val);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  document.getElementById("ai-new-chat").addEventListener("click", () => {
    activeId = null;
    closePreview();
    renderHistory();
    renderMessages();
  });

  document.querySelectorAll("#ai-mode-pills .ai-mode").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#ai-mode-pills .ai-mode").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      mode = b.dataset.mode;
    });
  });

  document.querySelectorAll(".ai-starter").forEach((b) => {
    b.addEventListener("click", () => sendPrompt(b.dataset.prompt));
  });

  document.getElementById("ai-preview-close").addEventListener("click", closePreview);
  togglePreviewBtn.addEventListener("click", () => {
    if (previewPane.classList.contains("hidden") && lastHtmlPreview) openPreview(lastHtmlPreview);
    else closePreview();
  });
  document.getElementById("ai-preview-pop").addEventListener("click", () => {
    if (!lastHtmlPreview) return;
    const url = URL.createObjectURL(new Blob([lastHtmlPreview], { type: "text/html" }));
    window.open(url, "_blank");
  });

  // Settings Modal
  const modal = document.getElementById("ai-modal");
  const keyIn = document.getElementById("ai-custom-key");
  const endIn = document.getElementById("ai-custom-endpoint");
  document.getElementById("ai-settings-btn").addEventListener("click", () => {
    keyIn.value = localStorage.getItem("nh-ai-key") || "";
    endIn.value = localStorage.getItem("nh-ai-endpoint") || "";
    modal.classList.remove("hidden");
  });
  document.getElementById("ai-modal-close").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("ai-save-key").addEventListener("click", () => {
    localStorage.setItem("nh-ai-key", keyIn.value.trim());
    localStorage.setItem("nh-ai-endpoint", endIn.value.trim());
    modal.classList.add("hidden");
  });
  document.getElementById("ai-clear-key").addEventListener("click", () => {
    localStorage.removeItem("nh-ai-key");
    localStorage.removeItem("nh-ai-endpoint");
    keyIn.value = "";
    endIn.value = "";
    modal.classList.add("hidden");
  });

  renderHistory();
  renderMessages();
})();
