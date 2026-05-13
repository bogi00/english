(function () {
  "use strict";

  const topics = Array.isArray(window.EXAM_TOPICS) ? window.EXAM_TOPICS : [];
  const app = document.querySelector("#app");
  const counter = document.querySelector("#learnedCounter");
  const storageKey = "jogiVizsgaHaladas.v1";

  const statusMap = {
    "not-started": {
      label: "Még nem tanultam",
      className: "status-not-started"
    },
    reviewed: {
      label: "Átnéztem",
      className: "status-reviewed"
    },
    learned: {
      label: "Megtanultam",
      className: "status-learned"
    },
    repeat: {
      label: "Ismételni kell",
      className: "status-repeat"
    }
  };

  const sectionMap = {
    kidolgozas: "Kidolgozott tétel",
    kartyak: "Tanulókártyák",
    feladatok: "Feladatok",
    kerdessor: "Kérdéssor"
  };

  const state = {
    search: "",
    flash: {},
    exam: null,
    speech: {
      voices: [],
      selectedVoiceURI: "",
      rate: 0.9,
      pitch: 1,
      volume: 1,
      currentTopicId: "",
      isSpeaking: false,
      isPaused: false,
      warning: ""
    }
  };

  const speechSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const hungarianVoiceWarning =
    "A böngésződben nincs telepített magyar felolvasó hang. A felolvasás működhet, de az ékezetes szavak kiejtése nem lesz tökéletes.";

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved && typeof saved === "object" ? saved : {};
    } catch (error) {
      return {};
    }
  }

  function writeProgress(progress) {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  }

  function getTopicStatus(topicId) {
    return readProgress()[topicId] || "not-started";
  }

  function setTopicStatus(topicId, value) {
    const progress = readProgress();
    progress[topicId] = statusMap[value] ? value : "not-started";
    writeProgress(progress);
    updateCounter();
  }

  function getCounts() {
    const progress = readProgress();
    return topics.reduce(
      (acc, topic) => {
        const status = progress[topic.id] || "not-started";
        acc.total += 1;
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      },
      { total: 0, "not-started": 0, reviewed: 0, learned: 0, repeat: 0 }
    );
  }

  function updateCounter() {
    const counts = getCounts();
    counter.textContent = `${counts.learned} / ${counts.total} megtanult tétel`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalize(value) {
    return String(value || "")
      .toLocaleLowerCase("hu-HU")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function isHungarianVoice(voice) {
    const lang = String(voice?.lang || "").toLocaleLowerCase("hu-HU");
    return lang === "hu-hu" || lang.includes("hu");
  }

  function loadSpeechVoices() {
    if (!speechSupported) {
      state.speech.warning = "A böngésződ nem támogatja a beépített szövegfelolvasást.";
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    state.speech.voices = voices;
    const selectedStillExists = voices.some((voice) => voice.voiceURI === state.speech.selectedVoiceURI);

    if (!selectedStillExists) {
      const hungarianVoice = voices.find(isHungarianVoice);
      state.speech.selectedVoiceURI = hungarianVoice?.voiceURI || voices[0]?.voiceURI || "";
    }

    state.speech.warning = voices.some(isHungarianVoice) ? "" : hungarianVoiceWarning;
    updateSpeechControls();
  }

  function getSelectedVoice() {
    if (!speechSupported) {
      return null;
    }

    const voices = state.speech.voices.length ? state.speech.voices : window.speechSynthesis.getVoices();
    return (
      voices.find((voice) => voice.voiceURI === state.speech.selectedVoiceURI) ||
      voices.find(isHungarianVoice) ||
      null
    );
  }

  function getSpeechText(topic) {
    if (topic.speechText) {
      return topic.speechText;
    }

    const concepts = (topic.concepts || [])
      .map((item) => `${item.term}: ${item.definition}`)
      .join(". ");
    return [
      `${topic.number}. tétel. ${topic.title}.`,
      "Bevezetés.",
      topic.intro,
      "Fogalmak.",
      concepts,
      "Részletes magyarázat.",
      ...(topic.detailed || []),
      "Példák.",
      ...(topic.examples || []),
      "Vizsgán kiemelendő mondatok.",
      ...(topic.highlights || []),
      "Összefoglalás.",
      topic.summary
    ]
      .filter(Boolean)
      .join(" ");
  }

  function sortedSpeechVoices() {
    return [...state.speech.voices].sort((left, right) => {
      if (isHungarianVoice(left) && !isHungarianVoice(right)) {
        return -1;
      }
      if (!isHungarianVoice(left) && isHungarianVoice(right)) {
        return 1;
      }
      return left.name.localeCompare(right.name, "hu-HU");
    });
  }

  function updateSpeechControls() {
    const panel = document.querySelector("[data-speech-panel]");
    if (!panel) {
      return;
    }

    const warning = panel.querySelector("[data-speech-warning]");
    const status = panel.querySelector("[data-speech-status]");
    const voiceSelect = panel.querySelector("[data-speech-voice]");
    const rateValue = panel.querySelector("[data-speech-value='rate']");
    const pitchValue = panel.querySelector("[data-speech-value='pitch']");
    const volumeValue = panel.querySelector("[data-speech-value='volume']");

    if (warning) {
      warning.textContent = state.speech.warning;
      warning.hidden = !state.speech.warning;
    }

    if (status) {
      if (!speechSupported) {
        status.textContent = "Felolvasás nem támogatott";
      } else if (state.speech.isPaused) {
        status.textContent = "Felolvasás szünetel";
      } else if (state.speech.isSpeaking) {
        status.textContent = "Felolvasás folyamatban";
      } else {
        status.textContent = "Felolvasásra kész";
      }
    }

    if (voiceSelect) {
      const voices = sortedSpeechVoices();
      if (!voices.length) {
        voiceSelect.innerHTML = `<option value="">Hangok betöltése...</option>`;
      } else {
        voiceSelect.innerHTML = voices
          .map((voice) => {
            const selected = voice.voiceURI === state.speech.selectedVoiceURI ? "selected" : "";
            const prefix = isHungarianVoice(voice) ? "Magyar hang: " : "Más nyelvű hang: ";
            return `<option value="${escapeHtml(voice.voiceURI)}" ${selected}>${escapeHtml(prefix + voice.name)} (${escapeHtml(voice.lang || "ismeretlen")})</option>`;
          })
          .join("");
      }
    }

    if (rateValue) {
      rateValue.textContent = state.speech.rate.toFixed(1);
    }
    if (pitchValue) {
      pitchValue.textContent = state.speech.pitch.toFixed(1);
    }
    if (volumeValue) {
      volumeValue.textContent = state.speech.volume.toFixed(1);
    }
  }

  function route() {
    const raw = window.location.hash.replace(/^#\/?/, "") || "home";
    const parts = raw.split("/");
    if (parts[0] === "topic") {
      return {
        page: "topic",
        id: decodeURIComponent(parts[1] || ""),
        section: parts[2] && sectionMap[parts[2]] ? parts[2] : "kidolgozas"
      };
    }
    if (parts[0] === "exam") {
      return { page: "exam" };
    }
    return { page: "home" };
  }

  function statusSelect(topic) {
    const status = getTopicStatus(topic.id);
    const options = Object.entries(statusMap)
      .map(([value, item]) => {
        const selected = value === status ? "selected" : "";
        return `<option value="${value}" ${selected}>${escapeHtml(item.label)}</option>`;
      })
      .join("");

    return `
      <select class="progress-select ${statusMap[status].className}" data-progress="${escapeHtml(topic.id)}" aria-label="Tanulási állapot">
        ${options}
      </select>
    `;
  }

  function renderHome() {
    const counts = getCounts();
    const query = normalize(state.search);
    const filteredTopics = topics.filter((topic) => normalize(topic.title).includes(query));
    const learnedPercent = counts.total ? Math.round((counts.learned / counts.total) * 100) : 0;

    app.innerHTML = `
      <section class="page-head">
        <div>
          <p class="eyebrow">Főoldal</p>
          <h1>Jogi tételsor tanulófelület</h1>
          <p class="lead">Haladásod és tétellistád egy áttekinthető felületen.</p>
        </div>
        <a class="button button-primary" href="#exam">Vizsga mód</a>
      </section>

      <section class="stats-row" aria-label="Haladás összesítése">
        <div class="stat-card"><strong>${counts.total}</strong><span>összes tétel</span></div>
        <div class="stat-card"><strong>${counts.learned}</strong><span>megtanult</span></div>
        <div class="stat-card"><strong>${counts.reviewed}</strong><span>átnézett</span></div>
        <div class="stat-card"><strong>${counts.repeat}</strong><span>ismétlendő</span></div>
      </section>

      <div class="panel">
        <div class="flash-progress" aria-label="Megtanult tételek aránya">
          <strong>${learnedPercent}% kész</strong>
          <div class="meter"><span style="width: ${learnedPercent}%"></span></div>
        </div>
      </div>

      <section class="toolbar">
        <label class="search-box">
          <span class="sr-only">Keresés tételcímben</span>
          <input id="topicSearch" type="search" placeholder="Keresés a tételek címében..." value="${escapeHtml(state.search)}" autocomplete="off">
        </label>
        <span class="badge">${filteredTopics.length} találat</span>
      </section>

      ${renderTopicList(filteredTopics)}
    `;

    const search = app.querySelector("#topicSearch");
    if (search) {
      search.focus({ preventScroll: true });
      const end = search.value.length;
      search.setSelectionRange(end, end);
    }
  }

  function renderTopicList(list) {
    if (!topics.length) {
      return `
        <div class="empty-state">
          <h2>Nincs még tétel a data.js fájlban</h2>
          <p>A teljes tételsort a <strong>window.EXAM_TOPICS</strong> tömbbe kell felvenni.</p>
        </div>
      `;
    }

    if (!list.length) {
      return `
        <div class="empty-state">
          <h2>Nincs találat</h2>
          <p>Próbálj rövidebb vagy másik keresőkifejezést.</p>
        </div>
      `;
    }

    return `
      <section class="topic-grid" aria-label="Tételek">
        ${list.map(renderTopicCard).join("")}
      </section>
    `;
  }

  function renderTopicCard(topic) {
    const status = getTopicStatus(topic.id);
    const statusLabel = statusMap[status].label;
    const badgeClass = status === "learned" ? "badge-green" : status === "repeat" ? "badge-orange" : "";

    return `
      <article class="topic-card" data-status="${escapeHtml(status)}">
        <div class="topic-card-main">
          <span class="topic-number">${escapeHtml(topic.number)}.</span>
          <h2 class="topic-title">${escapeHtml(topic.title)}</h2>
          ${topic.note ? `<p class="topic-note">${escapeHtml(topic.note)}</p>` : ""}
        </div>
        <nav class="topic-actions" aria-label="${escapeHtml(topic.title)} műveletek">
          <a class="button button-small" href="#topic/${encodeURIComponent(topic.id)}/kidolgozas">Kidolgozott tétel</a>
          <a class="button button-small" href="#topic/${encodeURIComponent(topic.id)}/kartyak">Tanulókártyák</a>
          <a class="button button-small" href="#topic/${encodeURIComponent(topic.id)}/feladatok">Feladatok</a>
          <a class="button button-small" href="#topic/${encodeURIComponent(topic.id)}/kerdessor">Kérdéssor</a>
        </nav>
        <footer class="topic-footer">
          <span class="badge ${badgeClass}">${escapeHtml(statusLabel)}</span>
          ${statusSelect(topic)}
        </footer>
      </article>
    `;
  }

  function renderTopic(topicId, section) {
    const topic = topics.find((item) => item.id === topicId);
    if (!topic) {
      app.innerHTML = `
        <div class="empty-state">
          <h1>Nem található tétel</h1>
          <p>A keresett tétel nincs a data.js fájlban.</p>
          <a class="button button-primary" href="#home">Vissza a főoldalra</a>
        </div>
      `;
      return;
    }

    app.innerHTML = `
      <div class="topic-layout">
        <div class="topic-topbar">
          <a class="button button-ghost" href="#home">Vissza a főoldalra</a>
          <div>${statusSelect(topic)}</div>
        </div>

        <section class="page-head">
          <div>
            <p class="eyebrow">${escapeHtml(topic.number)}. tétel</p>
            <h1>${escapeHtml(topic.title)}</h1>
          </div>
        </section>

        <nav class="section-tabs" aria-label="Tétel részei">
          ${Object.entries(sectionMap)
            .map(([key, label]) => {
              const current = key === section ? 'aria-current="page"' : "";
              return `<a class="button" ${current} href="#topic/${encodeURIComponent(topic.id)}/${key}">${escapeHtml(label)}</a>`;
            })
            .join("")}
        </nav>

        ${renderSpeechControls(topic)}
        ${renderTopicSection(topic, section)}
      </div>
    `;
    updateSpeechControls();
  }

  function renderTopicSection(topic, section) {
    if (section === "kartyak") {
      return renderFlashcards(topic);
    }
    if (section === "feladatok") {
      return renderTasks(topic);
    }
    if (section === "kerdessor") {
      return renderQuestions(topic);
    }
    return renderWorkedTopic(topic);
  }

  function renderSpeechControls(topic) {
    return `
      <section class="speech-panel" data-speech-panel data-topic="${escapeHtml(topic.id)}" aria-label="Magyar szövegfelolvasás">
        <div class="speech-head">
          <div>
            <p class="eyebrow">Magyar felolvasás</p>
            <h2>Tétel felolvasása</h2>
          </div>
          <span class="badge" data-speech-status>Felolvasásra kész</span>
        </div>

        <p class="speech-warning" data-speech-warning hidden></p>

        <div class="speech-settings">
          <label>
            <span>Magyar hang</span>
            <select class="progress-select" data-speech-voice aria-label="Magyar felolvasó hang kiválasztása">
              <option value="">Hangok betöltése...</option>
            </select>
          </label>
          <label>
            <span>Sebesség: <strong data-speech-value="rate">${state.speech.rate.toFixed(1)}</strong></span>
            <input type="range" min="0.6" max="1.4" step="0.1" value="${state.speech.rate}" data-speech-setting="rate">
          </label>
          <label>
            <span>Hangmagasság: <strong data-speech-value="pitch">${state.speech.pitch.toFixed(1)}</strong></span>
            <input type="range" min="0.7" max="1.3" step="0.1" value="${state.speech.pitch}" data-speech-setting="pitch">
          </label>
          <label>
            <span>Hangerő: <strong data-speech-value="volume">${state.speech.volume.toFixed(1)}</strong></span>
            <input type="range" min="0" max="1" step="0.1" value="${state.speech.volume}" data-speech-setting="volume">
          </label>
        </div>

        <div class="speech-actions">
          <button class="button button-primary" type="button" data-action="speech-start" data-topic="${escapeHtml(topic.id)}">Tétel felolvasása magyarul</button>
          <button class="button" type="button" data-action="speech-pause">Felolvasás szüneteltetése</button>
          <button class="button" type="button" data-action="speech-resume">Felolvasás folytatása</button>
          <button class="button button-danger" type="button" data-action="speech-stop">Felolvasás leállítása</button>
        </div>
      </section>
    `;
  }

  function renderWorkedTopic(topic) {
    return `
      <article class="panel">
        <section class="content-section">
          <h2>Rövid bevezetés</h2>
          <p>${escapeHtml(topic.intro)}</p>
        </section>
        <section class="content-section">
          <h2>Fogalmak</h2>
          <dl class="concept-list">
            ${(topic.concepts || [])
              .map(
                (item) => `
                  <div>
                    <dt>${escapeHtml(item.term)}</dt>
                    <dd>${escapeHtml(item.definition)}</dd>
                  </div>
                `
              )
              .join("")}
          </dl>
        </section>
        <section class="content-section">
          <h2>Részletes magyarázat</h2>
          ${(topic.detailed || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        </section>
        <section class="content-section">
          <h2>Fontos szabályok</h2>
          <ul class="clean-list">${(topic.rules || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </section>
        <section class="content-section">
          <h2>Példák</h2>
          <ul class="clean-list">${(topic.examples || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </section>
        <section class="content-section">
          <h2>Vizsgán kiemelendő mondatok</h2>
          <ul class="quote-list">${(topic.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </section>
        <section class="content-section">
          <h2>Rövid összefoglalás</h2>
          <p>${escapeHtml(topic.summary)}</p>
        </section>
      </article>
    `;
  }

  function getFlashState(topic) {
    if (!state.flash[topic.id]) {
      state.flash[topic.id] = {
        index: 0,
        known: 0,
        revealed: false,
        completed: false
      };
    }
    return state.flash[topic.id];
  }

  function renderFlashcards(topic) {
    const cards = topic.flashcards || [];
    const flash = getFlashState(topic);

    if (!cards.length) {
      return `<div class="empty-state"><h2>Nincs tanulókártya ehhez a tételhez</h2></div>`;
    }

    if (flash.completed) {
      return `
        <section class="flash-wrap">
          <div class="flashcard">
            <p class="eyebrow">Eredmény</p>
            <h2>${flash.known} / ${cards.length} kártyát tudtál</h2>
            <p>${flash.known === cards.length ? "Szép munka, ez a tétel erősen áll." : "Érdemes még egyszer átfutni a bizonytalan fogalmakat."}</p>
            <button class="button button-primary" type="button" data-action="flash-restart" data-topic="${escapeHtml(topic.id)}">Újrakezdés</button>
          </div>
        </section>
      `;
    }

    const current = cards[flash.index];
    const percent = Math.round((flash.index / cards.length) * 100);

    return `
      <section class="flash-wrap">
        <div class="flash-progress">
          <strong>${flash.index + 1}. kártya / ${cards.length}</strong>
          <div class="meter"><span style="width: ${percent}%"></span></div>
          <span class="badge badge-green">${flash.known} tudtam</span>
        </div>
        <article class="flashcard">
          <div>
            <p class="eyebrow">Kérdés</p>
            <div class="flashcard-question">${escapeHtml(current.question)}</div>
          </div>
          ${flash.revealed ? `<div class="flashcard-answer"><strong>Válasz:</strong> ${escapeHtml(current.answer)}</div>` : ""}
          <div class="flash-actions">
            ${
              flash.revealed
                ? `
                  <button class="button button-primary" type="button" data-action="flash-known" data-topic="${escapeHtml(topic.id)}">Tudtam</button>
                  <button class="button button-danger" type="button" data-action="flash-unknown" data-topic="${escapeHtml(topic.id)}">Nem tudtam</button>
                `
                : `<button class="button button-secondary" type="button" data-action="flash-reveal" data-topic="${escapeHtml(topic.id)}">Mutasd a választ</button>`
            }
          </div>
        </article>
      </section>
    `;
  }

  function renderTasks(topic) {
    const mc = topic.tasks?.multipleChoice || topic.questionSet?.multipleChoice || [];
    return `
      <section class="question-grid">
        <article class="question-card wide-card">
          <p class="eyebrow">Összevont gyakorlás</p>
          <h2>Feleletválasztós feladatok – ${mc.length} kérdés</h2>
          <p class="lead-small">A korábbi feladatok és kérdéssor összevonva jelenik meg. Itt csak feleletválasztós kérdések vannak, sok gyakorlással és azonnali ellenőrzéssel.</p>
          ${mc.map((item, index) => renderMultipleChoice(item, `task-${topic.id}-${index}`)).join("")}
        </article>
      </section>
    `;
  }

  function solutionButton(id) {
    return `<button class="button button-secondary button-small" type="button" data-action="toggle-solution" data-target="solution-${id}">Megoldás mutatása</button>`;
  }

  function renderQuestions(topic) {
    const mc = topic.questionSet?.multipleChoice || topic.tasks?.multipleChoice || [];
    return `
      <section class="question-grid">
        <article class="question-card wide-card">
          <p class="eyebrow">Kérdéssor</p>
          <h2>Nagy feleletválasztós kérdéssor – ${mc.length} kérdés</h2>
          <p class="lead-small">Ebben a részben csak feleletválasztós kérdések vannak. Minden kérdésnél 4 válaszlehetőség, helyes válasz és rövid magyarázat segíti a tanulást.</p>
          ${mc.map((item, index) => renderMultipleChoice(item, `question-${topic.id}-${index}`)).join("")}
        </article>
      </section>
    `;
  }

  function renderMultipleChoice(item, index) {
    const rawIndex = String(index);
    const group = rawIndex.startsWith("mc-") ? rawIndex : `mc-${rawIndex}`;
    const trailingNumber = rawIndex.match(/(\d+)$/);
    const displayNumber = Number.isFinite(Number(index)) ? Number(index) + 1 : trailingNumber ? Number(trailingNumber[1]) + 1 : "";
    const numberLabel = displayNumber ? `${displayNumber}. ` : "";
    return `
      <div class="mc-block" data-mc-card="${group}" data-answer="${item.answerIndex ?? item.correct ?? 0}">
        <h3>${numberLabel}${escapeHtml(item.question)}</h3>
        <div class="choice-list">
          ${item.options
            .map(
              (option, optionIndex) => `
                <label class="choice-row" data-choice="${optionIndex}">
                  <input type="radio" name="${group}" value="${optionIndex}">
                  <span>${escapeHtml(option)}</span>
                </label>
              `
            )
            .join("")}
        </div>
        <button class="button button-secondary button-small" type="button" data-action="check-choice" data-group="${group}">Válasz ellenőrzése</button>
        <p class="choice-feedback" data-feedback="${group}"></p>
        <div class="solution" id="solution-${group}">
          <p><strong>Helyes válasz:</strong> ${escapeHtml(item.options[item.answerIndex ?? item.correct ?? 0])}</p>
          <p>${escapeHtml(item.explanation || "A helyes válasz a tétel fogalmaihoz és szabályaihoz kapcsolódik.")}</p>
        </div>
      </div>
    `;
  }

  function pickRandom(source, count) {
    const pool = [...source];
    const result = [];
    while (pool.length && result.length < count) {
      const index = Math.floor(Math.random() * pool.length);
      result.push(pool.splice(index, 1)[0]);
    }
    return result;
  }

  function createExam() {
    if (!topics.length) {
      state.exam = null;
      return;
    }

    const topic = topics[Math.floor(Math.random() * topics.length)];
    state.exam = {
      topic,
      short: pickRandom(topic.questionSet?.short || [], 5),
      cards: pickRandom(topic.flashcards || [], 3),
      essay: pickRandom(topic.questionSet?.essay || [], 1)[0] || "Fejtsd ki a tétel lényegét összefüggően!"
    };
  }

  function renderExam() {
    if (!state.exam) {
      createExam();
    }

    if (!state.exam) {
      app.innerHTML = `
        <div class="empty-state">
          <h1>Nincs tétel a vizsga módhoz</h1>
          <p>Adj hozzá legalább egy tételt a data.js fájlban.</p>
          <a class="button button-primary" href="#home">Vissza a főoldalra</a>
        </div>
      `;
      return;
    }

    const exam = state.exam;
    app.innerHTML = `
      <section class="page-head">
        <div>
          <p class="eyebrow">Vizsga mód</p>
          <h1>${escapeHtml(exam.topic.title)}</h1>
          <p class="lead">Véletlenszerű beugrók, tanulókártyák és egy kifejtős kérdés.</p>
        </div>
        <button class="button button-primary" type="button" data-action="new-exam">Új tétel</button>
      </section>

      <section class="exam-grid">
        <article class="exam-card">
          <h2>5 beugró kérdés</h2>
          <ol class="clean-list">
            ${exam.short.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ol>
        </article>

        <article class="exam-card">
          <h2>3 tanulókártya</h2>
          <div class="exam-flash-list">
            ${exam.cards
              .map(
                (card, index) => `
                  <div class="exam-flash-item">
                    <h3>${index + 1}. ${escapeHtml(card.question)}</h3>
                    <button class="button button-secondary button-small" type="button" data-action="toggle-solution" data-target="exam-card-${index}">Válasz mutatása</button>
                    <div class="solution" id="exam-card-${index}">
                      <p>${escapeHtml(card.answer)}</p>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>

        <article class="exam-card">
          <h2>1 kifejtős kérdés</h2>
          <p>${escapeHtml(exam.essay)}</p>
          <textarea class="short-answer" rows="7" placeholder="Vázold fel a feleleted fő pontjait..."></textarea>
        </article>
      </section>
    `;
  }

  function render() {
    updateCounter();
    const current = route();
    if (current.page === "topic") {
      renderTopic(current.id, current.section);
    } else if (current.page === "exam") {
      renderExam();
    } else {
      renderHome();
    }
    app.focus({ preventScroll: true });
  }

  document.addEventListener("input", (event) => {
    if (event.target.id === "topicSearch") {
      state.search = event.target.value;
      renderHome();
      return;
    }

    const setting = event.target.dataset.speechSetting;
    if (setting && setting in state.speech) {
      state.speech[setting] = Number(event.target.value);
      updateSpeechControls();
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.dataset.speechVoice !== undefined) {
      state.speech.selectedVoiceURI = event.target.value;
      updateSpeechControls();
      return;
    }

    const topicId = event.target.dataset.progress;
    if (!topicId) {
      return;
    }
    setTopicStatus(topicId, event.target.value);
    render();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    const action = button.dataset.action;

    if (action === "toggle-solution") {
      const target = document.getElementById(button.dataset.target);
      if (!target) {
        return;
      }
      const visible = target.classList.toggle("is-visible");
      button.textContent = visible ? "Megoldás elrejtése" : "Megoldás mutatása";
      return;
    }

    if (action === "check-choice") {
      checkChoice(button.dataset.group);
      return;
    }

    if (action === "new-exam") {
      createExam();
      renderExam();
      return;
    }

    if (action === "speech-start") {
      startSpeech(button.dataset.topic);
      return;
    }

    if (action === "speech-pause") {
      pauseSpeech();
      return;
    }

    if (action === "speech-resume") {
      resumeSpeech();
      return;
    }

    if (action === "speech-stop") {
      stopSpeech();
      return;
    }

    if (action.startsWith("flash-")) {
      handleFlashAction(action, button.dataset.topic);
    }
  });

  function startSpeech(topicId) {
    const topic = topics.find((item) => item.id === topicId);
    if (!topic) {
      return;
    }

    if (!speechSupported) {
      state.speech.warning = "A böngésződ nem támogatja a beépített szövegfelolvasást.";
      updateSpeechControls();
      return;
    }

    loadSpeechVoices();
    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(getSpeechText(topic));
    const selectedVoice = getSelectedVoice();
    utterance.lang = "hu-HU";
    utterance.rate = state.speech.rate || 0.9;
    utterance.pitch = state.speech.pitch || 1;
    utterance.volume = state.speech.volume ?? 1;

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      state.speech.selectedVoiceURI = selectedVoice.voiceURI;
    }

    if (!state.speech.voices.some(isHungarianVoice)) {
      state.speech.warning = hungarianVoiceWarning;
    }

    state.speech.currentTopicId = topic.id;
    state.speech.isSpeaking = true;
    state.speech.isPaused = false;

    utterance.onstart = () => {
      state.speech.isSpeaking = true;
      state.speech.isPaused = false;
      updateSpeechControls();
    };

    utterance.onend = () => {
      state.speech.isSpeaking = false;
      state.speech.isPaused = false;
      state.speech.currentTopicId = "";
      updateSpeechControls();
    };

    utterance.onerror = () => {
      state.speech.isSpeaking = false;
      state.speech.isPaused = false;
      state.speech.warning = state.speech.warning || "A felolvasás közben hiba történt.";
      updateSpeechControls();
    };

    window.speechSynthesis.speak(utterance);
    updateSpeechControls();
  }

  function pauseSpeech() {
    if (!speechSupported) {
      return;
    }
    window.speechSynthesis.pause();
    state.speech.isPaused = true;
    state.speech.isSpeaking = true;
    updateSpeechControls();
  }

  function resumeSpeech() {
    if (!speechSupported) {
      return;
    }
    window.speechSynthesis.resume();
    state.speech.isPaused = false;
    state.speech.isSpeaking = window.speechSynthesis.speaking;
    updateSpeechControls();
  }

  function stopSpeech() {
    if (!speechSupported) {
      return;
    }
    window.speechSynthesis.cancel();
    state.speech.isSpeaking = false;
    state.speech.isPaused = false;
    state.speech.currentTopicId = "";
    updateSpeechControls();
  }

  function checkChoice(group) {
    const card = document.querySelector(`[data-mc-card="${group}"]`);
    const feedback = document.querySelector(`[data-feedback="${group}"]`);
    if (!card || !feedback) {
      return;
    }

    const selected = card.querySelector(`input[name="${group}"]:checked`);
    const answer = Number(card.dataset.answer);
    const rows = card.querySelectorAll(".choice-row");

    rows.forEach((row) => {
      row.classList.remove("is-correct", "is-wrong");
      if (Number(row.dataset.choice) === answer) {
        row.classList.add("is-correct");
      }
    });

    const solution = document.getElementById(`solution-${group}`);
    if (solution) {
      solution.classList.add("is-visible");
    }

    feedback.classList.add("is-visible");
    if (!selected) {
      feedback.textContent = "Válassz egy lehetőséget, a helyes választ zölddel jelöltem.";
      feedback.className = "choice-feedback is-visible bad";
      return;
    }

    const selectedValue = Number(selected.value);
    if (selectedValue === answer) {
      feedback.textContent = "Helyes válasz.";
      feedback.className = "choice-feedback is-visible good";
    } else {
      const selectedRow = card.querySelector(`[data-choice="${selectedValue}"]`);
      if (selectedRow) {
        selectedRow.classList.add("is-wrong");
      }
      feedback.textContent = "Nem ez a helyes válasz.";
      feedback.className = "choice-feedback is-visible bad";
    }
  }

  function handleFlashAction(action, topicId) {
    const topic = topics.find((item) => item.id === topicId);
    if (!topic) {
      return;
    }
    const flash = getFlashState(topic);
    const cards = topic.flashcards || [];

    if (action === "flash-restart") {
      state.flash[topic.id] = {
        index: 0,
        known: 0,
        revealed: false,
        completed: false
      };
      renderTopic(topic.id, "kartyak");
      return;
    }

    if (action === "flash-reveal") {
      flash.revealed = true;
      renderTopic(topic.id, "kartyak");
      return;
    }

    if (action === "flash-known") {
      flash.known += 1;
      advanceFlash(flash, cards);
      renderTopic(topic.id, "kartyak");
      return;
    }

    if (action === "flash-unknown") {
      advanceFlash(flash, cards);
      renderTopic(topic.id, "kartyak");
    }
  }

  function advanceFlash(flash, cards) {
    flash.revealed = false;
    if (flash.index >= cards.length - 1) {
      flash.completed = true;
      return;
    }
    flash.index += 1;
  }

  window.addEventListener("hashchange", render);
  if (speechSupported) {
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", loadSpeechVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadSpeechVoices;
    }
    loadSpeechVoices();
  } else {
    state.speech.warning = "A böngésződ nem támogatja a beépített szövegfelolvasást.";
  }
  updateCounter();
  render();
})();
