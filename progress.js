// Progressi locali di Quiz Alex: statistiche e ripasso degli errori.
(() => {
  "use strict";
  const KEY = "quizAlexProgressV1";
  let sessionSaved = false;

  function readData() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        sessions: Number(value.sessions) || 0,
        answered: Number(value.answered) || 0,
        mistakes: Number(value.mistakes) || 0,
        best: Number(value.best) || 0,
        review: Array.isArray(value.review) ? value.review : []
      };
    } catch {
      return { sessions: 0, answered: 0, mistakes: 0, best: 0, review: [] };
    }
  }

  function saveData(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch { return false; }
  }

  function localButton(label, handler, parent) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = handler;
    parent.append(button);
    return button;
  }

  function addReview(question) {
    const data = readData();
    const prompt = String(question[2] || "");
    const found = data.review.find(item => item.prompt === prompt);
    if (found) {
      found.count = (Number(found.count) || 1) + 1;
      found.lastSeen = Date.now();
    } else {
      data.review.push({
        subject: String(question[0] || ""),
        truth: String(question[1] || ""),
        prompt,
        hint: String(question[3] || ""),
        explanation: String(question[4] || ""),
        count: 1,
        lastSeen: Date.now()
      });
    }
    data.mistakes += 1;
    saveData(data);
  }

  const originalGo = go;
  go = function(...args) {
    sessionSaved = false;
    return originalGo.apply(this, args);
  };

  const originalStop = stop;
  stop = function(question) {
    addReview(question);
    return originalStop.apply(this, arguments);
  };

  const originalDone = done;
  done = function(expired, eliminated) {
    if (!sessionSaved && Array.isArray(s) && s.length) {
      sessionSaved = true;
      // Count only questions actually reached; on elimination the current
      // question is also an attempt, even though the user does not advance.
      const attempted = Math.min(s.length, i + (eliminated ? 1 : 0));
      const correct = Math.max(0, attempted - err.length);
      const accuracy = attempted ? Math.round(correct / attempted * 100) : 0;
      const data = readData();
      data.sessions += 1;
      data.answered += attempted;
      data.best = Math.max(data.best, accuracy);
      saveData(data);
    }
    return originalDone.apply(this, arguments);
  };

  function showStats() {
    const data = readData();
    a.innerHTML = "";
    btn("Menu", home);
    el("h1", "Diario di volo");
    const stats = [
      ["Simulazioni concluse", data.sessions],
      ["Domande affrontate", data.answered],
      ["Errori registrati", data.mistakes],
      ["Miglior precisione", data.best + "%"],
      ["Da ripassare", data.review.length]
    ];
    stats.forEach(([label, value]) => {
      const card = el("section");
      card.style.cssText = "background:#141b24;border:1px solid #56606c;border-radius:10px;padding:12px 16px;margin:10px 0";
      el("small", label, card);
      const number = el("h2", String(value), card);
      number.style.margin = "4px 0 0";
    });
    el("p", "I dati restano salvati su questo dispositivo. Se cancelli i dati del browser o disinstalli la PWA, potresti perderli.");
    btn("Ripassa gli errori", showReview);
  }

  function showReview() {
    const data = readData();
    a.innerHTML = "";
    btn("Menu", home);
    el("h1", "Ripasso degli errori");
    if (!data.review.length) {
      el("p", "Nessun errore in archivio. Continua ad allenarti!");
      btn("Statistiche", showStats);
      return;
    }
    el("p", data.review.length + " domande da ripassare. Le più sbagliate sono mostrate per prime.");
    data.review.sort((x, y) => (y.count - x.count) || (y.lastSeen - x.lastSeen));
    data.review.forEach((item, index) => {
      const card = el("details");
      card.style.cssText = "background:#141b24;border:1px solid #56606c;border-radius:10px;padding:12px;margin:10px 0";
      const summary = el("summary", item.subject + " · " + item.count + (item.count === 1 ? " errore" : " errori"), card);
      summary.style.color = "#5dff9a";
      el("p", item.prompt, card);
      localButton("Mostra risposta", () => {
        const old = card.querySelector(".review-answer");
        if (old) { old.remove(); return; }
        const answer = el("div", "", card);
        answer.className = "review-answer";
        answer.style.cssText = "border-left:3px solid #5dff9a;padding-left:12px;margin:12px 0";
        el("p", "Risposta corretta: " + (item.truth === "V" ? "VERO" : "FALSO") + ". " + item.hint, answer);
        if (item.explanation) el("p", item.explanation, answer);
        localButton("Segna come ripassata", () => {
          const latest = readData();
          latest.review = latest.review.filter(entry => entry.prompt !== item.prompt);
          saveData(latest);
          showReview();
        }, answer);
      }, card);
    });
    btn("Statistiche", showStats);
  }

  const originalHome = home;
  home = function() {
    originalHome.apply(this, arguments);
    btn("STATISTICHE", showStats);
    btn("RIPASSO ERRORI", showReview);
  };
  home();
})();