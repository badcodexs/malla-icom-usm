(function () {
  'use strict';

  const STORAGE_KEY_STATUS = 'malla_icom_usm_6607_status_v1';
  const STORAGE_KEY_PRACTICES = 'malla_icom_usm_6607_practices_v1';

  const { programInfo, categories, semesters, courses } = window.MALLA_COMERCIAL_DATA;

  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const courseMap = new Map(courses.map((c) => [c.id, c]));

  let statusMap = loadStatuses();
  let practiceState = loadJSON(STORAGE_KEY_PRACTICES, { p1: false, p2: false });

  let clickMode = 'approve'; // 'approve' | 'in_progress'
  let activeCategoryFilter = null;

  // Referencias al DOM
  const gridEl = document.getElementById('malla-grid');
  const legendEl = document.getElementById('category-legend');
  const hintBarEl = document.getElementById('hint-bar');
  const announcerEl = document.getElementById('announcer');
  const statsSummaryEl = document.getElementById('stats-summary');
  const milestonesRowEl = document.getElementById('milestones-row');
  const programLabelEl = document.getElementById('program-label');

  // Botones de herramientas
  const btnClearAll = document.getElementById('btn-clear-all');
  const btnApproveAll = document.getElementById('btn-approve-all');
  const btnModeToggle = document.getElementById('btn-mode-toggle');

  const cardElements = new Map();

  const DEFAULT_HINT =
    'Toca o haz clic para aprobar · Usa "Modo Clic" o clic derecho para marcar "En curso" · Tu avance se guarda automáticamente.';

  function supportsHover() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {
      // Ignorar errores de almacenamiento privado
    }
    return fallback;
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // Ignorar
    }
  }

  function getEmptyStatuses() {
    const map = {};
    for (const c of courses) {
      map[c.id] = 'pending';
    }
    return map;
  }

  function loadStatuses() {
    const saved = loadJSON(STORAGE_KEY_STATUS, null);
    if (saved) {
      return { ...getEmptyStatuses(), ...saved };
    }
    return getEmptyStatuses();
  }

  function getTotalApprovedCredits() {
    let sum = 0;
    for (const c of courses) {
      if (statusMap[c.id] === 'approved') {
        sum += c.credits;
      }
    }
    return sum;
  }

  function getUnlockedBy(courseId) {
    const unlocked = [];
    for (const c of courses) {
      if (c.prereqs.includes(courseId)) {
        unlocked.push(c.id);
      }
    }
    return unlocked;
  }

  function isCourseUnlocked(courseId, approvedCreditsTotal) {
    const course = courseMap.get(courseId);
    if (!course) return true;
    const coursesOk = course.prereqs.every((reqId) => statusMap[reqId] === 'approved');
    if (!coursesOk) return false;
    if (course.minCredits && approvedCreditsTotal < course.minCredits) {
      return false;
    }
    return true;
  }

  function announce(msg) {
    if (!announcerEl) return;
    announcerEl.textContent = '';
    window.requestAnimationFrame(() => {
      announcerEl.textContent = msg;
    });
  }

  // ================= INICIALIZACIÓN =================
  function init() {
    if (programLabelEl) {
      programLabelEl.textContent = `${programInfo.career} (${programInfo.plan}) · ${programInfo.campus}`;
    }
    hintBarEl.textContent = DEFAULT_HINT;

    renderGrid();
    renderLegend();
    updateAllCards();
    updateStats();
    bindEvents();
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    cardElements.clear();

    for (const sem of semesters) {
      const col = document.createElement('section');
      col.className = 'semester-col';
      col.setAttribute('aria-labelledby', `sem-heading-${sem.num}`);

      const header = document.createElement('h2');
      header.id = `sem-heading-${sem.num}`;
      header.className = 'semester-header' + (sem.milestone ? ' has-milestone' : '');

      const srPrefix = document.createElement('span');
      srPrefix.className = 'visually-hidden';
      srPrefix.textContent = 'Semestre ';

      const romanText = document.createElement('span');
      romanText.textContent = sem.roman;

      header.append(srPrefix, romanText);

      if (sem.milestone) {
        const milestoneEl = document.createElement('span');
        milestoneEl.className = 'milestone-tag';
        milestoneEl.textContent = sem.milestone;
        header.appendChild(milestoneEl);
      }

      col.appendChild(header);

      const semCourses = courses.filter((c) => c.sem === sem.num);
      for (const course of semCourses) {
        const card = createCourseCard(course);
        col.appendChild(card);
        cardElements.set(course.id, card);
      }

      gridEl.appendChild(col);
    }
  }

  function createCourseCard(course) {
    const cat = categoryMap.get(course.cat);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'course-card';
    btn.dataset.courseId = String(course.id);
    btn.dataset.cat = course.cat;
    btn.style.setProperty('--cat-color', cat ? cat.color : '#545454');

    const relationTag = document.createElement('span');
    relationTag.className = 'relation-tag';
    relationTag.setAttribute('aria-hidden', 'true');
    btn.appendChild(relationTag);

    const top = document.createElement('div');
    top.className = 'card-top';

    const codeSpan = document.createElement('span');
    codeSpan.className = 'course-code';
    codeSpan.textContent = course.code;

    const idBadge = document.createElement('span');
    idBadge.className = 'course-id-badge';
    idBadge.setAttribute('aria-hidden', 'true');
    idBadge.textContent = String(course.id);

    top.append(codeSpan, idBadge);

    const body = document.createElement('div');
    body.className = 'card-body';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'course-name';
    nameSpan.textContent = course.name;

    body.appendChild(nameSpan);

    const bottom = document.createElement('div');
    bottom.className = 'card-bottom';

    const prereqList = document.createElement('div');
    prereqList.className = 'prereq-list';
    prereqList.setAttribute('aria-hidden', 'true');

    for (const reqId of course.prereqs) {
      const reqCourse = courseMap.get(reqId);
      if (!reqCourse) continue;
      const reqCat = categoryMap.get(reqCourse.cat);
      const dot = document.createElement('span');
      dot.className = 'prereq-dot';
      dot.style.setProperty('--prereq-color', reqCat ? reqCat.color : '#555555');
      dot.textContent = String(reqId);
      prereqList.appendChild(dot);
    }

    if (course.minCredits) {
      const credDot = document.createElement('span');
      credDot.className = 'prereq-dot is-credit-req';
      credDot.title = `Requiere ${course.minCredits} créditos SCT aprobados`;
      credDot.textContent = `${course.minCredits}c`;
      prereqList.appendChild(credDot);
    }

    const creditsBox = document.createElement('span');
    creditsBox.className = 'credits-box' + (course.estimatedCredits ? ' is-estimated' : '');
    creditsBox.textContent = course.estimatedCredits ? `${course.credits}*` : String(course.credits);
    creditsBox.title = course.estimatedCredits
      ? `${course.credits} créditos SCT estimados (0 SCT en PDF referencial SIGA)`
      : `${course.credits} créditos SCT`;

    bottom.append(prereqList, creditsBox);

    const inProgressPill = document.createElement('span');
    inProgressPill.className = 'in-progress-pill';
    inProgressPill.setAttribute('aria-hidden', 'true');
    inProgressPill.textContent = 'En curso';
    inProgressPill.hidden = true;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'slash-overlay');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');

    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', '0');
    line.setAttribute('y1', '0');
    line.setAttribute('x2', '100');
    line.setAttribute('y2', '100');
    line.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(line);

    btn.append(top, body, bottom, inProgressPill, svg);

    btn.addEventListener('click', () => handleCardClick(course.id));
    btn.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      toggleInProgress(course.id);
    });
    btn.addEventListener('mouseenter', () => {
      if (supportsHover()) highlightRelations(course.id);
    });
    btn.addEventListener('mouseleave', () => {
      if (supportsHover()) clearRelationHighlights();
    });
    btn.addEventListener('focus', () => {
      if (btn.matches(':focus-visible')) highlightRelations(course.id);
    });
    btn.addEventListener('blur', clearRelationHighlights);

    return btn;
  }

  function renderLegend() {
    legendEl.innerHTML = '';
    for (const cat of categories) {
      const li = document.createElement('li');
      li.className = 'legend-item';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-tool';
      btn.style.border = '1px solid transparent';
      btn.style.background = 'transparent';
      btn.style.padding = '0.12rem 0.4rem';
      btn.style.fontWeight = '500';
      btn.style.minBlockSize = '22px';
      btn.dataset.catId = cat.id;
      btn.setAttribute('aria-pressed', 'false');

      const dot = document.createElement('span');
      dot.className = 'legend-dot';
      dot.style.setProperty('--dot-color', cat.color);
      dot.setAttribute('aria-hidden', 'true');

      const label = document.createElement('span');
      label.textContent = cat.name;

      btn.append(dot, label);
      btn.addEventListener('click', () => toggleCategoryFilter(cat.id));

      li.appendChild(btn);
      legendEl.appendChild(li);
    }
  }

  // ================= ACTUALIZACIÓN DE TARJETAS Y MÉTRICAS =================
  function updateAllCards() {
    const approvedCreditsTotal = getTotalApprovedCredits();

    for (const course of courses) {
      const cardEl = cardElements.get(course.id);
      if (!cardEl) continue;

      const state = statusMap[course.id] || 'pending';
      const unlocked = isCourseUnlocked(course.id, approvedCreditsTotal);
      const isApproved = state === 'approved';
      const isInProgress = state === 'in_progress';

      cardEl.classList.toggle('is-approved', isApproved);
      cardEl.classList.toggle('is-in-progress', isInProgress);
      cardEl.classList.toggle('is-locked', !unlocked && !isApproved);

      if (activeCategoryFilter) {
        cardEl.style.opacity = course.cat === activeCategoryFilter ? '1' : '0.22';
      } else {
        cardEl.style.opacity = '';
      }

      const pill = cardEl.querySelector('.in-progress-pill');
      if (pill) {
        pill.hidden = !isInProgress || isApproved;
      }

      cardEl.setAttribute('aria-pressed', isApproved ? 'true' : 'false');

      const reqNames = course.prereqs
        .map((id) => courseMap.get(id)?.name)
        .filter(Boolean);
      if (course.minCredits) {
        reqNames.push(`${course.minCredits} créditos aprobados`);
      }

      const statusText = isApproved
        ? 'Aprobado'
        : isInProgress
          ? 'En curso'
          : unlocked
            ? 'Disponible para cursar'
            : 'Bloqueado por prerrequisitos';

      const descParts = [`Estado: ${statusText}`, `${course.credits} créditos SCT`];
      if (reqNames.length > 0) {
        descParts.push(`Prerrequisitos: ${reqNames.join(', ')}`);
      }
      cardEl.setAttribute('aria-description', descParts.join('. '));
    }
  }

  function updateStats() {
    let approvedCount = 0;
    let inProgressCount = 0;
    let approvedCredits = 0;
    let totalCredits = 0;

    let licApproved = 0;
    let licTotal = 0;

    for (const c of courses) {
      totalCredits += c.credits;
      const isApp = statusMap[c.id] === 'approved';
      const isProg = statusMap[c.id] === 'in_progress';

      if (isApp) {
        approvedCount += 1;
        approvedCredits += c.credits;
      } else if (isProg) {
        inProgressCount += 1;
      }

      if (c.sem <= 8) {
        licTotal += 1;
        if (isApp) licApproved += 1;
      }
    }

    const totalCourses = courses.length;
    const creditsPct = totalCredits > 0 ? Math.round((approvedCredits / totalCredits) * 100) : 0;
    const coursesPct = totalCourses > 0 ? Math.round((approvedCount / totalCourses) * 100) : 0;

    statsSummaryEl.innerHTML = `
      <span>Créditos aprobados: <strong>${approvedCredits} / ${totalCredits} SCT</strong> (${creditsPct}%)</span>
      <span>Total ramos: <strong>${approvedCount} / ${totalCourses}</strong> (${coursesPct}%)</span>
      <span>En curso: <strong>${inProgressCount}</strong></span>
    `;

    const req1Done = approvedCredits >= 143;
    const licPct = Math.round((licApproved / licTotal) * 100);

    milestonesRowEl.innerHTML = `
      <span class="milestone-pill ${req1Done ? 'is-complete' : ''}">
        Req.1 Seminario (143 SCT): <strong>${Math.min(approvedCredits, 143)} / 143 SCT</strong> ${req1Done ? '✓' : ''}
      </span>
      <span class="milestone-pill ${licApproved === licTotal ? 'is-complete' : ''}">
        Licenciatura (Sem I–VIII): <strong>${licApproved}/${licTotal}</strong> (${licPct}%)
      </span>
      <button type="button" id="btn-prac-1" class="practice-btn" aria-pressed="${practiceState.p1 ? 'true' : 'false'}">
        ${practiceState.p1 ? '✓ ' : ''}Práctica I (2 meses · Sem IV)
      </button>
      <button type="button" id="btn-prac-2" class="practice-btn" aria-pressed="${practiceState.p2 ? 'true' : 'false'}">
        ${practiceState.p2 ? '✓ ' : ''}Práctica II (2 meses · Sem VIII)
      </button>
    `;

    document.getElementById('btn-prac-1')?.addEventListener('click', () => {
      practiceState.p1 = !practiceState.p1;
      saveJSON(STORAGE_KEY_PRACTICES, practiceState);
      updateStats();
    });

    document.getElementById('btn-prac-2')?.addEventListener('click', () => {
      practiceState.p2 = !practiceState.p2;
      saveJSON(STORAGE_KEY_PRACTICES, practiceState);
      updateStats();
    });
  }

  // ================= INTERACCIONES =================
  function handleCardClick(courseId) {
    if (clickMode === 'in_progress') {
      toggleInProgress(courseId);
      return;
    }

    const course = courseMap.get(courseId);
    const current = statusMap[courseId] || 'pending';
    const next = current === 'approved' ? 'pending' : 'approved';
    statusMap[courseId] = next;

    saveJSON(STORAGE_KEY_STATUS, statusMap);
    updateAllCards();
    updateStats();
    if (supportsHover()) {
      highlightRelations(courseId);
    }

    announce(`${course.name}: marcado como ${next === 'approved' ? 'aprobado' : 'pendiente'}.`);
  }

  function toggleInProgress(courseId) {
    const course = courseMap.get(courseId);
    const current = statusMap[courseId] || 'pending';
    const next = current === 'in_progress' ? 'pending' : 'in_progress';
    statusMap[courseId] = next;

    saveJSON(STORAGE_KEY_STATUS, statusMap);
    updateAllCards();
    updateStats();
    if (supportsHover()) {
      highlightRelations(courseId);
    }

    announce(`${course.name}: marcado como ${next === 'in_progress' ? 'en curso' : 'pendiente'}.`);
  }

  function highlightRelations(courseId) {
    if (activeCategoryFilter) return;

    const course = courseMap.get(courseId);
    if (!course) return;

    const prereqIds = new Set(course.prereqs);
    const unlockIds = new Set(getUnlockedBy(courseId));

    gridEl.classList.add('is-hovering');

    for (const [id, el] of cardElements.entries()) {
      const isSelf = id === courseId;
      const isReq = prereqIds.has(id);
      const isUnl = unlockIds.has(id);

      el.classList.toggle('is-hovered', isSelf);
      el.classList.toggle('is-prereq-highlight', isReq);
      el.classList.toggle('is-unlock-highlight', isUnl);

      const tag = el.querySelector('.relation-tag');
      if (tag) {
        if (isReq) {
          tag.textContent = 'Prerrequisito';
        } else if (isUnl) {
          tag.textContent = 'Abre este ramo';
        } else {
          tag.textContent = '';
        }
      }
    }

    const reqParts = Array.from(prereqIds).map((id) => `#${id} ${courseMap.get(id)?.code}`);
    if (course.minCredits) {
      reqParts.push(`${course.minCredits} SCT aprobados`);
    }
    const reqText = reqParts.length > 0 ? reqParts.join(', ') : 'Sin prerrequisitos';

    const unlText =
      unlockIds.size > 0
        ? Array.from(unlockIds)
            .map((id) => `#${id} ${courseMap.get(id)?.code}`)
            .join(', ')
        : 'Ninguno directo';

    const estLabel = course.estimatedCredits ? ' estimados' : '';
    const displayName = course.fullName || course.name;

    hintBarEl.innerHTML = `<strong>#${course.id} ${course.code} — ${displayName}</strong> (${course.credits} SCT${estLabel}) · <strong>Requiere:</strong> ${reqText} · <strong>Abre:</strong> ${unlText}`;
  }

  function clearRelationHighlights() {
    gridEl.classList.remove('is-hovering');
    for (const el of cardElements.values()) {
      el.classList.remove('is-hovered', 'is-prereq-highlight', 'is-unlock-highlight');
    }
    hintBarEl.textContent = DEFAULT_HINT;
  }

  function toggleCategoryFilter(catId) {
    activeCategoryFilter = activeCategoryFilter === catId ? null : catId;

    const allBtns = legendEl.querySelectorAll('button[data-cat-id]');
    for (const b of allBtns) {
      const active = b.dataset.catId === activeCategoryFilter;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.style.background = active ? '#f1f5f9' : 'transparent';
      b.style.borderColor = active ? '#94a3b8' : 'transparent';
    }

    updateAllCards();
  }

  function bindEvents() {
    btnClearAll.addEventListener('click', () => {
      statusMap = getEmptyStatuses();
      saveJSON(STORAGE_KEY_STATUS, statusMap);
      updateAllCards();
      updateStats();
      announce('Se limpiaron todas las asignaturas.');
    });

    btnApproveAll.addEventListener('click', () => {
      const all = {};
      for (const c of courses) {
        all[c.id] = 'approved';
      }
      statusMap = all;
      saveJSON(STORAGE_KEY_STATUS, statusMap);
      updateAllCards();
      updateStats();
      announce('Se marcaron todas las asignaturas como aprobadas.');
    });

    btnModeToggle.addEventListener('click', () => {
      clickMode = clickMode === 'approve' ? 'in_progress' : 'approve';
      const isProgMode = clickMode === 'in_progress';
      btnModeToggle.setAttribute('aria-pressed', isProgMode ? 'true' : 'false');
      btnModeToggle.textContent = isProgMode
        ? 'Modo Clic: Marcar "En curso"'
        : 'Modo Clic: Aprobar ramo';
      announce(btnModeToggle.textContent);
    });
  }

  init();
})();
