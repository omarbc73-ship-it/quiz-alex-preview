// Progressi locali di Quiz Alex: statistiche e ripasso degli errori.
(() => {
  "use strict";
  const KEY = "quizAlexProgressV1";
  let sessionSaved = false;
  let studyStartedAt = 0;

  function readData() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        sessions: Number(value.sessions) || 0,
        answered: Number(value.answered) || 0,
        mistakes: Number(value.mistakes) || 0,
        best: Number(value.best) || 0,
        review: Array.isArray(value.review) ? value.review : [],
        bySubject: value.bySubject && typeof value.bySubject === "object" ? value.bySubject : {},
        studyMinutes: Number(value.studyMinutes) || 0
      };
    } catch {
      return { sessions: 0, answered: 0, mistakes: 0, best: 0, review: [], bySubject: {}, studyMinutes: 0 };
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
    studyStartedAt = Date.now();
    return originalGo.apply(this, args);
  };

  // Registra ogni risposta per materia prima che la schermata passi alla domanda successiva.
  const originalAsk = ask;
  ask = function(...args) {
    const result = originalAsk.apply(this, args);
    if (Array.isArray(s) && s[i]) {
      [...a.querySelectorAll("button")]
        .filter(button => ["VERO", "FALSO"].includes(button.textContent.trim().toUpperCase()))
        .forEach(button => button.addEventListener("click", () => {
          const question = s[i];
          if (!question) return;
          const data = readData();
          const subject = String(question[0] || "Altra materia");
          const stats = data.bySubject[subject] || { attempted: 0, correct: 0 };
          stats.attempted += 1;
          if (button.textContent.trim().toUpperCase() === (question[1] === "V" ? "VERO" : "FALSO")) stats.correct += 1;
          data.bySubject[subject] = stats;
          saveData(data);
        }, { once: true, capture: true }));
    }
    return result;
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
      if (studyStartedAt) data.studyMinutes += Math.max(0, Math.round((Date.now() - studyStartedAt) / 60000));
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
      ["Tempo di studio registrato", Math.floor(data.studyMinutes / 60) + " h " + (data.studyMinutes % 60) + " min"],
      ["Da ripassare", data.review.length]
    ];
    stats.forEach(([label, value]) => {
      const card = el("section");
      card.style.cssText = "background:#141b24;border:1px solid #56606c;border-radius:10px;padding:12px 16px;margin:10px 0";
      el("small", label, card);
      const number = el("h2", String(value), card);
      number.style.margin = "4px 0 0";
    });
    const bySubject = Object.entries(data.bySubject || {}).sort((a, b) => (b[1].attempted || 0) - (a[1].attempted || 0));
    if (bySubject.length) {
      const heading = el("h2", "Progressi per materia");
      heading.style.cssText = "margin-top:22px";
      a.append(heading);
      bySubject.forEach(([subject, value]) => {
        const attempted = Number(value.attempted) || 0;
        const correct = Number(value.correct) || 0;
        const accuracy = attempted ? Math.round(correct / attempted * 100) : 0;
        const card = el("section");
        card.style.cssText = "background:#141b24;border:1px solid #56606c;border-radius:10px;padding:12px 16px;margin:8px 0";
        el("strong", subject, card);
        el("p", accuracy + "% corrette · " + attempted + " risposte", card);
        const bar = el("div", "", card);
        bar.style.cssText = "height:6px;background:#394653;border-radius:8px;overflow:hidden";
        const fill = el("div", "", bar);
        fill.style.cssText = "height:100%;width:" + accuracy + "%;background:#5dff9a";
      });
    }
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