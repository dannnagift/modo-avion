const STORY_DATA = {
  scenes: {
    tocador: {
      name: "01. El Tocador",
      description: "Tu apartamento antes de salir. El perfume caro funciona como armadura.",
      artTheme: "tocador",
      hotspots: [
        {
          id: "perfume",
          label: "Frasco de perfume",
          x: 26,
          y: 58,
          tag: "RITUAL",
          title: "Dos atomizaciones en el cuello",
          text: "No es cualquier fragancia; es la que usaste la primera noche que hablaron hasta las cuatro de la mañana. Sabes perfectamente que la memoria olfativa juega a tu favor.",
          requires: null,
          unlocksMessage: "Has desbloqueado una pista sobre el historial entre ustedes."
        },
        {
          id: "celular_tocador",
          label: "Notificación en pantalla",
          x: 68,
          y: 44,
          tag: "MENSAJE ENTRANTE",
          title: "Mateo · 11:38 p. m.",
          text: "«¿Vas a caer hoy o te vas a quedar haciéndote la difícil?». Ningún signo de cariño, solo el reto habitual para ver quién cede primero.",
          requires: "perfume",
          lockedHint: "Primero termina de prepararte frente al tocador antes de revisar el teléfono."
        }
      ]
    },
    barra: {
      name: "02. La Barra de la Terraza",
      description: "Luces violetas, graves vibrando en el pecho y miradas que miden cada movimiento.",
      artTheme: "barra",
      hotspots: [
        {
          id: "copa",
          label: "Copa sin terminar",
          x: 32,
          y: 62,
          tag: "OBSERVACIÓN",
          title: "El juego de las apariencias",
          text: "A tu alrededor todos graban videos con flash fingiendo que es la mejor noche de sus vidas. Notas que Mateo está al otro lado de la barra, riendo demasiado fuerte cada vez que miras hacia allá.",
          requires: null
        },
        {
          id: "ticket",
          label: "Servilleta doblada",
          x: 72,
          y: 66,
          tag: "DETALLE OCULTO",
          title: "La nota del bartender",
          text: "«Alguien de chaqueta negra preguntó hace diez minutos si habías llegado sola». Mateo pretende indiferencia en público, pero lleva toda la noche pendiente de la puerta.",
          requires: "copa",
          lockedHint: "Observa primero el ambiente de la barra antes de acercarte."
        }
      ]
    },
    balcon: {
      name: "03. El Balcón Privado",
      description: "El ruido del club queda atrás de un vidrio corredizo. El aire frío despeja la mente.",
      artTheme: "balcon",
      hotspots: [
        {
          id: "ciudad",
          label: "Horizonte nocturno",
          x: 42,
          y: 38,
          tag: "PENSAMIENTO",
          title: "La fatiga de 'portarse bonito'",
          text: "Siempre impecable, siempre inalcanzable, siempre respondiendo con ironía. Te preguntas cuánto tiempo más puedes sostener un personaje que no te deja decir lo que realmente quieres.",
          requires: null
        },
        {
          id: "chaqueta",
          label: "Chaqueta en la baranda",
          x: 74,
          y: 55,
          tag: "ENCUENTRO INMINENTE",
          title: "Él acaba de salir al balcón",
          text: "Mateo deja su chaqueta junto a ti y apoya los codos en la baranda. «Sabía que ibas a venir», dice con esa sonrisa segura que antes te desarmaba.",
          requires: "ciudad",
          lockedHint: "Tómate un segundo para respirar frente a la ciudad antes de mirar quién llegó."
        }
      ]
    }
  },

  decisions: [
    {
      id: "decision_1",
      actTag: "ACTO II · EL PRIMER MOVIMIENTO",
      title: "En medio de la pista, todos miran",
      context:
        "Antes de salir al balcón, Mateo se cruza contigo frente a su grupo de amigos. Te saluda con un abrazo breve, casi casual, como si fueras una conocida más, mientras te sostiene la mirada esperando que tú busques su atención.",
      choices: [
        {
          id: "d1_coraza",
          title: "Sonreír con frialdad y seguir de largo",
          hint: "Mantienes el control total. Nadie sabrá que te importó.",
          effects: { autenticidad: -15, compostura: +20 },
          logText: "En la pista: Elegiste tu armadura de indiferencia y seguiste caminando.",
          consequence:
            "Le devuelves una sonrisa impecable, le rozas el hombro como quien saluda a un extraño y sigues hacia la barra. Ves por el rabillo del ojo cómo su sonrisa se borra al instante."
        },
        {
          id: "d1_autentica",
          title: "Sostenerle la mirada y decirle la verdad",
          hint: "Rompes el guion: «Si querías verme, no hacía falta tanto teatro».",
          effects: { autenticidad: +25, compostura: -5 },
          logText: "En la pista: Desarmaste su pose con una frase directa.",
          consequence:
            "Mateo parpadea sorprendido, descolocado porque no seguiste el juego de siempre. Por primera vez en la noche, baja los hombros y deja de actuar frente a sus amigos."
        },
        {
          id: "d1_impulso",
          title: "Subir una historia coqueteando con alguien más",
          hint: "Usas las redes como arma para provocar celos inmediatos.",
          effects: { autenticidad: -20, compostura: -20 },
          logText: "En la pista: Publicaste una historia estratégica para provocarlo.",
          consequence:
            "Publicas el clip con flash. A los cuarenta segundos Mateo lo ve, pero en lugar de acercarse, su expresión se endurece. La tensión deja de ser juego y se vuelve orgullo."
        }
      ]
    },
    {
      id: "decision_2",
      actTag: "ACTO III · A SOLAS EN EL BALCÓN",
      title: "Sin público ni cámaras",
      context:
        "En el balcón, lejos de la música, Mateo baja la voz: «Siempre haces lo mismo, Valeria. Llegas, pones el mundo a tus pies y luego desapareces. ¿Qué es lo que realmente quieres conmigo?».",
      choices: [
        {
          id: "d2_vulnerable",
          title: "Quitarse la máscara y hablar sin filtros",
          hint: "Admites que te cansa jugar a quién siente menos.",
          effects: { autenticidad: +30, compostura: +5 },
          logText: "En el balcón: Confesaste que no quieres un juego de apariencias.",
          consequence:
            "Respiras hondo. «No quiero portarme bonito para gustarte, Mateo. Si vamos a estar aquí, que sea de verdad, sin medir quién responde más tarde»."
        },
        {
          id: "d2_control",
          title: "Responder con ironía y mantener el misterio",
          hint: "«No busco nada, solo vine a disfrutar la noche».",
          effects: { autenticidad: -15, compostura: +25 },
          logText: "En el balcón: Reafirmaste tu independencia absoluta sin ceder terreno.",
          consequence:
            "Te acomodas el cabello y le sonríes con calma. Él asiente despacio, admirado pero derrotado: entiende que nunca va a cruzar la muralla que construiste."
        },
        {
          id: "d2_ruptura",
          title: "Reprocharle su actitud y marcharte sin escuchar",
          hint: "Descargas toda la frustración acumulada en el peor momento.",
          effects: { autenticidad: +5, compostura: -30 },
          logText: "En el balcón: Estallaste y dejaste la conversación a medias.",
          consequence:
            "Las palabras salen atropelladas, cargadas de orgullo herido. Antes de que él pueda responder, das media vuelta y cruzas el salón rumbo a la salida."
        }
      ]
    }
  ],

  endings: {
    frecuencia_real: {
      badge: "FINAL I · FRECUENCIA REAL",
      title: "Sin modo avión",
      story:
        "Por primera vez en meses, la noche deja de sentirse como una coreografía. Mateo guarda su teléfono y te escucha sin poses. No tienen todas las respuestas, pero ambos saben que ya no necesitan fingir indiferencia para sentirse valiosos.",
      reflection:
        "Portarse bonito no significa esconder lo que sientes detrás de una vitrina. La verdadera seguridad empieza cuando te atreves a mostrarte sin armadura."
    },
    trono_cristal: {
      badge: "FINAL II · EL TRONO DE CRISTAL",
      title: "Intocable, pero a solas",
      story:
        "Sales del club exactamente como entraste: impecable, admirada por todos y sin haber cedido un solo milímetro. En el asiento trasero del auto de regreso, tu teléfono brilla con decenas de reacciones a tus historias, pero la pantalla de chat sigue en silencio.",
      reflection:
        "Ganaste el juego del orgullo y mantuviste el control absoluto, pero descubriste que una coraza perfecta también impide que alguien llegue hasta ti."
    },
    cortocircuito: {
      badge: "FINAL III · CORTOCIRCUITO",
      title: "Ruido en la señal",
      story:
        "La presión de sostener una imagen que no coincidía con lo que sentías terminó fracturando la noche. El aire frío de la madrugada te acompaña mientras caminas hacia casa, entendiendo que competir por atención siempre deja un sabor vacío.",
      reflection:
        "Cuando conviertes el afecto en una batalla de egos, incluso las victorias se sienten como una derrota."
    }
  }
};

const STORAGE_KEY = "modo_avion_state_v1";

let state = {
  currentScreen: "screen-intro",
  currentScene: "tocador",
  autenticidad: 50,
  compostura: 50,
  visitedHotspots: [],
  currentDecisionIndex: 0,
  decisionLog: [],
  unlockedEndings: []
};

const screens = document.querySelectorAll(".screen");
const hud = document.getElementById("hud");
const barAutenticidad = document.getElementById("bar-autenticidad");
const barCompostura = document.getElementById("bar-compostura");
const countDecisiones = document.getElementById("count-decisiones");
const endingsBadge = document.getElementById("endings-badge");

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
    } catch (e) {
      console.error("Error leyendo el estado guardado:", e);
    }
  }
}

function resetStoryProgress() {
  const preservedEndings = [...state.unlockedEndings];
  state = {
    currentScreen: "screen-character",
    currentScene: "tocador",
    autenticidad: 50,
    compostura: 50,
    visitedHotspots: [],
    currentDecisionIndex: 0,
    decisionLog: [],
    unlockedEndings: preservedEndings
  };
  saveState();
  updateHUD();
  navigateTo("screen-character");
}

function navigateTo(screenId) {
  screens.forEach((sec) => sec.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
    state.currentScreen = screenId;
  }

  if (screenId === "screen-intro") {
    hud.classList.add("hidden");
  } else {
    hud.classList.remove("hidden");
  }

  if (screenId === "screen-explore") {
    renderScene(state.currentScene);
  } else if (screenId === "screen-decision") {
    renderDecision(state.currentDecisionIndex);
  } else if (screenId === "screen-ending") {
    renderEnding();
  }

  saveState();
}

function updateHUD() {
  const clamp = (val) => Math.max(0, Math.min(100, val));
  state.autenticidad = clamp(state.autenticidad);
  state.compostura = clamp(state.compostura);

  barAutenticidad.style.width = `${state.autenticidad}%`;
  barCompostura.style.width = `${state.compostura}%`;
  countDecisiones.textContent = state.decisionLog.length;
  endingsBadge.textContent = `Finales descubiertos: ${state.unlockedEndings.length} / 3`;
}

function getSceneSVG(theme) {
  const palettes = {
    tocador: { bg1: "#1c1326", bg2: "#0d0b14", accent: "#f5c26b", circleX: "28%", circleY: "42%" },
    barra: { bg1: "#261029", bg2: "#0d0b14", accent: "#ff3366", circleX: "65%", circleY: "35%" },
    balcon: { bg1: "#101b2e", bg2: "#090a10", accent: "#8b5cf6", circleX: "50%", circleY: "30%" }
  };
  const p = palettes[theme] || palettes.tocador;

  return `
    <svg viewBox="0 0 800 410" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="grad-${theme}" cx="${p.circleX}" cy="${p.circleY}" r="65%">
          <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.32"/>
          <stop offset="55%" stop-color="${p.bg1}" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="${p.bg2}" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="800" height="410" fill="url(#grad-${theme})"/>
      <line x1="0" y1="310" x2="800" y2="310" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <circle cx="400" cy="180" r="135" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
    </svg>
  `;
}

function renderScene(sceneKey) {
  state.currentScene = sceneKey;
  const sceneData = STORY_DATA.scenes[sceneKey];

  document.querySelectorAll(".loc-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.scene === sceneKey);
  });

  document.getElementById("scene-name").textContent = sceneData.name;
  document.getElementById("scene-desc").textContent = sceneData.description;
  document.getElementById("stage-art").innerHTML = getSceneSVG(sceneData.artTheme);

  const hotspotsLayer = document.getElementById("hotspots-layer");
  hotspotsLayer.innerHTML = "";

  sceneData.hotspots.forEach((spot) => {
    const isVisited = state.visitedHotspots.includes(spot.id);
    const isLocked = spot.requires && !state.visitedHotspots.includes(spot.requires);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hotspot ${isVisited ? "visited" : ""} ${isLocked ? "locked" : ""}`;
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.textContent = isLocked ? `🔒 ${spot.label}` : spot.label;

    btn.addEventListener("click", () => handleHotspotClick(spot, isLocked));
    hotspotsLayer.appendChild(btn);
  });

  updateExploreProgress();
}

function handleHotspotClick(spot, isLocked) {
  const modal = document.getElementById("modal-object");
  const unlockNote = document.getElementById("modal-unlock-note");

  if (isLocked) {
    document.getElementById("modal-tag").textContent = "ELEMENTO BLOQUEADO";
    document.getElementById("modal-title").textContent = spot.label;
    document.getElementById("modal-text").textContent = spot.lockedHint;
    unlockNote.classList.add("hidden");
    modal.showModal();
    return;
  }

  document.getElementById("modal-tag").textContent = spot.tag;
  document.getElementById("modal-title").textContent = spot.title;
  document.getElementById("modal-text").textContent = spot.text;

  if (!state.visitedHotspots.includes(spot.id)) {
    state.visitedHotspots.push(spot.id);
    state.autenticidad += 3;
    updateHUD();
  }

  if (spot.unlocksMessage) {
    unlockNote.textContent = `✦ ${spot.unlocksMessage}`;
    unlockNote.classList.remove("hidden");
  } else {
    unlockNote.classList.add("hidden");
  }

  modal.showModal();
  renderScene(state.currentScene);
  saveState();
}

function updateExploreProgress() {
  const totalSpots = 6;
  const found = state.visitedHotspots.length;
  document.getElementById("clues-progress").textContent = `${found}/${totalSpots}`;

  const btnDecision = document.getElementById("btn-trigger-decision");
  if (found >= 3) {
    btnDecision.classList.remove("hidden");
  } else {
    btnDecision.classList.add("hidden");
  }
}

function renderDecision(index) {
  const decision = STORY_DATA.decisions[index];
  if (!decision) {
    navigateTo("screen-ending");
    return;
  }

  document.getElementById("decision-act-tag").textContent = decision.actTag;
  document.getElementById("decision-title").textContent = decision.title;
  document.getElementById("decision-context").textContent = decision.context;

  const choicesGrid = document.getElementById("choices-grid");
  const consequenceBox = document.getElementById("consequence-box");
  choicesGrid.innerHTML = "";
  consequenceBox.classList.add("hidden");

  decision.choices.forEach((choice) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "choice-card";
    card.innerHTML = `
      <span class="choice-title">${choice.title}</span>
      <span class="choice-hint">${choice.hint}</span>
    `;

    card.addEventListener("click", () => selectChoice(decision, choice, card));
    choicesGrid.appendChild(card);
  });
}

function selectChoice(decision, choice, selectedCard) {
  document.querySelectorAll(".choice-card").forEach((c) => {
    c.disabled = true;
  });
  selectedCard.classList.add("selected");

  state.autenticidad += choice.effects.autenticidad;
  state.compostura += choice.effects.compostura;
  state.decisionLog.push(choice.logText);

  updateHUD();
  renderBitacora();
  saveState();

  const consequenceBox = document.getElementById("consequence-box");
  document.getElementById("consequence-text").textContent = choice.consequence;
  consequenceBox.classList.remove("hidden");
}

function determineEndingKey() {
  if (state.compostura < 35) {
    return "cortocircuito";
  }
  if (state.autenticidad >= 65) {
    return "frecuencia_real";
  }
  return "trono_cristal";
}

function renderEnding() {
  const endingKey = determineEndingKey();
  const ending = STORY_DATA.endings[endingKey];

  if (!state.unlockedEndings.includes(endingKey)) {
    state.unlockedEndings.push(endingKey);
    saveState();
    updateHUD();
  }

  document.getElementById("ending-badge").textContent = ending.badge;
  document.getElementById("ending-title").textContent = ending.title;
  document.getElementById("ending-story").textContent = ending.story;
  document.getElementById("ending-reflection").textContent = ending.reflection;

  const list = document.getElementById("ending-choices-list");
  list.innerHTML = "";
  state.decisionLog.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    list.appendChild(li);
  });
}

function renderBitacora() {
  const list = document.getElementById("bitacora-list");
  list.innerHTML = "";

  if (state.decisionLog.length === 0) {
    list.innerHTML = `<li class="empty-msg">Aún no has tomado decisiones definitivas.</li>`;
    return;
  }

  state.decisionLog.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateHUD();
  renderBitacora();

  const btnContinue = document.getElementById("btn-continue");
  if (state.currentScreen !== "screen-intro" && state.visitedHotspots.length > 0) {
    btnContinue.classList.remove("hidden");
  }

  document.getElementById("btn-start").addEventListener("click", () => {
    resetStoryProgress();
  });

  btnContinue.addEventListener("click", () => {
    navigateTo(state.currentScreen);
  });

  document.getElementById("btn-to-explore").addEventListener("click", () => {
    navigateTo("screen-explore");
  });

  document.querySelectorAll(".loc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderScene(tab.dataset.scene);
    });
  });

  document.getElementById("btn-trigger-decision").addEventListener("click", () => {
    state.currentDecisionIndex = 0;
    navigateTo("screen-decision");
  });

  document.getElementById("btn-after-decision").addEventListener("click", () => {
    state.currentDecisionIndex += 1;
    if (state.currentDecisionIndex < STORY_DATA.decisions.length) {
      renderDecision(state.currentDecisionIndex);
    } else {
      navigateTo("screen-ending");
    }
  });

  const modalObj = document.getElementById("modal-object");
  document.getElementById("btn-close-modal").addEventListener("click", () => modalObj.close());
  document.getElementById("btn-confirm-modal").addEventListener("click", () => modalObj.close());

  const modalBitacora = document.getElementById("modal-bitacora");
  document.getElementById("btn-bitacora").addEventListener("click", () => {
    renderBitacora();
    modalBitacora.showModal();
  });
  document.getElementById("btn-close-bitacora").addEventListener("click", () => modalBitacora.close());

  document.getElementById("btn-reiniciar-hud").addEventListener("click", resetStoryProgress);
  document.getElementById("btn-restart-ending").addEventListener("click", resetStoryProgress);
});
