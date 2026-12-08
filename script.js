'use strict';

// SVG icons
const icons = {
    shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M12 8v5 M12 17h.01',
    home: 'm3 10 9-7 9 7v10h-6v-7H9v7H3z',
    clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M12 6v6l4 2',
    code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-16-4 20',
    alert: 'M12 3 2 21h20L12 3Z M12 9v5m0 3h.01',
    activity: 'M2 12h5l3-8 4 16 3-8h5',
    wallet: 'M3 5h16v14H3z M19 9h3v6h-3 M16 12h.01',
    lock: 'M5 10h14v11H5z M8 10V6a4 4 0 0 1 8 0v4',
    quiz: 'M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h3',
    book: 'M12 5v16 M3 3q5-1 9 2 4-3 9-2v16q-5-1-9 2-4-3-9-2z',
    printer: 'M6 9V3h12v6 M6 17H3V9h18v8h-3 M6 14h12v7H6z',
    panel: 'M3 3h18v18H3z M9 3v18 M15 9l-3 3 3 3',
    menu: 'M3 6h18 M3 12h18 M3 18h18',
    arrow: 'm9 5 7 7-7 7'
};

const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n] || icons.book}"/></svg>`;

// Navigation and reference data
const sections = [
    [
        'home', 'Overview', 'home', 'Start the investigation'
    ],
    [
        'timeline', 'Incident timeline', 'clock', 'Explore the events in chronological order'
    ],
    [
        'attack', 'Anatomy of the attack', 'code', 'Understand cross-site scripting · WS-2'
    ],
    [
        'failures', 'Security failures', 'alert', 'Examine the CIA triad and defensive controls'
    ],
    [
        'response', 'Incident response', 'activity', 'Evaluate containment and recovery · RIP-4'
    ],
    [
        'risk', 'Cyber insurance & risk', 'wallet', 'Explore risk treatment and trade-offs'
    ],
    [
        'protect', 'Protect yourself', 'lock', 'Build a student cybersecurity action plan'
    ],
    [
        'quiz', 'Knowledge assessment', 'quiz', 'Test your understanding with instant feedback'
    ],
    [
        'sources', 'Sources', 'book', 'Explore the original references'
    ]
];

const refs = [
    [
        'Instructure — Security Incident Update & FAQs', 'https://www.instructure.com/incident_update', 'Primary source: incident chronology, data scope and response.'
    ],
    [
        'Instructure — Customer security FAQs', 'https://www.instructure.com/incident-update/customers', 'Primary source: technical findings and remediation.'
    ],
    [
        'U.S. Department of Education — Technology Security Alert', 'https://fsapartners.ed.gov/fsa-print/publication/1007163', 'Government guidance for education institutions.'
    ],
    [
        'Reuters — Schools reach out to Canvas hackers as breach hits US classrooms', 'https://www.reuters.com/legal/litigation/schools-reach-out-hackers-canvas-breach-hits-us-classrooms-source-says-2026-05-08/', 'Independent reporting, May 8, 2026; attacker claims are not verified counts.'
    ],
    [
        'OWASP — Cross Site Scripting Prevention Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html', 'Technical guidance on safe rendering and sanitization.'
    ],
    [
        'OWASP — Multifactor Authentication Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html', 'Guidance on MFA and account protection.'
    ],
    [
        'OWASP — Content Security Policy Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html', 'Defense-in-depth guidance.'
    ]
];

const cite = (...ns) => ns.map(n => `<a class="source" href="${refs[n - 1][1]}" target="_blank" rel="noopener noreferrer" aria-label="Source ${n}">[${n}]</a>`).join('');

const tag = (s, k = '') => `<span class="tag ${k}">${s}</span>`;

const panel = (title, body) => `<article class="panel"><h3>${title}</h3>${body}</article>`;

const head = (n, title, desc) => `<div class="eyebrow">CASE FILE 001 / ${n}</div><h1>${title}</h1><p class="lead">${desc}</p>`;

// Incident timeline and learning content
const events = [
    [
        'APR 29', 'Detection', 'Instructure identifies unauthorized access, revokes it and brings in external investigators.', 1
    ],
    [
        'MAY 01', 'Public disclosure', 'The provider publicly reports a cybersecurity incident. Schools begin assessing their exposure.', 1, 4
    ],
    [
        'MAY 07', 'Second intrusion', 'A separate XSS flaw enables renewed access. Altered pages appear and Canvas is placed in maintenance mode.', 1, 2
    ],
    [
        'MAY 09', 'Service restored', 'Instructure reports that Canvas is available again. Forensic and data reviews continue.', 1
    ],
    [
        'MAY 11', 'Extortion agreement', 'The provider reports an agreement with the actor. Its statements about returned or destroyed data do not independently prove that every copy is gone.', 1
    ],
    [
        'JUN 08', 'Product changes', 'Instructure confirms the permanent discontinuation of the Free-for-Teacher product while describing plans for a replacement.', 1
    ]
];

const steps = [
    ['Untrusted content', 'XSS arises when a website interprets untrusted content as executable browser code rather than ordinary data.'], ['Trust boundary crossed', 'The provider attributes the incident to XSS and elevated application access. A user session can carry privileges that untrusted content should never inherit.'], ['Security impact', 'The initial intrusion exposed user-related information; the later event altered pages and interrupted service.'], ['Defensive controls', 'Context-aware output encoding, sanitization, restricted privileges and defense-in-depth reduce the chance and impact of XSS.']
];

const response = [
    [
        'Detect', 'The provider identified suspicious access on April 29 and engaged forensic specialists.', 'Watch how the application behaves, not just its servers.'
    ],
    [
        'Contain', 'Access was revoked; Canvas was temporarily taken offline following the second event.', 'Containment can disrupt users, so prepare alternatives.'
    ],
    [
        'Eradicate', 'Instructure reports addressing exploited vulnerabilities and privilege escalation paths.', 'Check for similar flaws and test the fixes.'
    ],
    [
        'Recover', 'Canvas returned to service, with further hardening and forensic review.', 'Verify recovery and communicate clearly with stakeholders.'
    ]
];

const qs = [
    [
        'What is XSS?',
        [
            'An encryption algorithm', 'Untrusted content executing as browser code', 'A hardware failure'
        ],
        1, 'XSS is a web application vulnerability involving unsafe handling of content.'
    ],
    [
        'Which CIA property is harmed when Canvas becomes unavailable?',
        [
            'Confidentiality', 'Integrity', 'Availability'
        ],
        2, 'Availability means authorized users can access services when needed.'
    ],
    [
        'What does cyber insurance primarily do?',
        [
            'Prevent XSS', 'Transfer some financial risk', 'Guarantee deletion of stolen data'
        ],
        1, 'Insurance can share eligible financial losses, but cannot guarantee technical security.'
    ],
    [
        'Which control directly helps prevent XSS?',
        [
            'Context-aware output encoding', 'More disk space', 'A longer password alone'
        ],
        0, 'Correct encoding treats untrusted input as data instead of executable code.'
    ],
    [
        'What should a student do if an unexpected Canvas login email arrives?',
        [
            'Enter credentials immediately', 'Forward it to all classmates', 'Open the official university portal independently and report suspicious messages'
        ],
        2, 'Independent verification reduces phishing risk.'
    ],
    [
        'Did Instructure report additional data theft during the May 7 intrusion?',
        [
            'Yes, confirmed', 'No additional data theft was reported', 'The outage proves all grades were stolen'
        ],
        1, 'Instructure reported no further data access or theft during the second incident.'
    ],
    [
        'What is a lesson from the second intrusion?',
        [
            'One patch eliminates every risk', 'Check related features for flaws and keep monitoring', 'Incident response ends at detection'
        ],
        1, 'Fixing one flaw does not guarantee other vulnerabilities are eliminated.'
    ]
];

const checklist = [
    ['Use the official IU portal', 'Avoid logging in from unexpected messages.'], ['Enable and protect MFA', 'Never approve a login request you did not initiate.'], ['Keep local coursework copies', 'Save assignments, notes and important deadlines securely.'], ['Verify incident updates', 'Use official university and vendor announcements.'], ['Report suspicious activity', 'Contact university IT/security using official channels.']
];

// Interactive state
const state = {
    timeline: 0,
    step: 0,
    demoInput: "<b>Hello, student!</b>",
    demoResult: null,
    response: 0,
    risk: 0,
    checks: new Set(),
    answers: Array(qs.length).fill(null),
    q: 0
};

// Page templates
const pages = {
    home: () => `<div class="hero">${head('APRIL–MAY 2026', 'The attack that disrupted finals week.', 'An interactive investigation into ShinyHunters, Instructure Canvas, and the security lessons that matter to IU students.')}${tag('WS-2 · Web security')} ${tag('RIP-4 · Incident response')}</div><div class="panel"><div class="eyebrow" style="color:var(--muted)">Security incident classification</div><div class="grid three"><div><div class="metric">XSS</div><span class="small">Reported vulnerability class ${cite(2)}</span></div><div><div class="metric">Extortion</div><span class="small">Threat category ${cite(3, 4)}</span></div><div><div class="metric">2</div><span class="small">Reported intrusion events ${cite(1)}</span></div></div></div><div class="callout"><p><strong>Why it matters:</strong> When a platform supports exams, assignments and communication, a cyberattack can disrupt an entire semester.</p></div>
        <div class="section-title">
            <h2>How did they get in?</h2>
        </div>
        <p class="lead">Two separate vulnerabilities. Two intrusions. One major security incident.</p>
        <div class="grid">
            <article class="panel">
                <div class="eyebrow">APRIL 29, 2026 / FIRST INTRUSION</div>
                <h3>From a free account to privileged access</h3>
                <p>ShinyHunters exploited a cross-site scripting (XSS) vulnerability in the customer support system associated with Canvas's Free-for-Teacher platform.</p>
                <p>The attackers compromised a support representative's authorization context, gaining access beyond the permissions of an ordinary user. ${cite(1, 2)}</p>
                <p><strong>Impact:</strong> Exposure of personal information and course-related data.</p>
            </article>
            <article class="panel">
                <div class="eyebrow">MAY 7, 2026 / SECOND INTRUSION</div>
                <h3>The attackers return</h3>
                <p>A separate XSS vulnerability in Canvas Discussions and weaknesses in authorization allowed the attackers to regain elevated access. ${cite(1, 2)}</p>
                <p>Canvas pages displayed extortion messages, and Instructure temporarily took the platform offline. The company reported no additional data theft during this second incident. ${cite(1)}</p>
                <p><strong>Impact:</strong> Page defacement and service disruption during finals week.</p>
            </article>
        </div>
        <div class="callout">
            <p><strong>The bigger security lesson:</strong> Fixing one vulnerability does not eliminate the underlying security problem. Organizations must investigate similar flaws, restrict privileges and continuously monitor their systems.</p>
        </div>
        <div class="section-title"><h2>Investigation itinerary</h2><span class="small">08 chapters</span></div><div class="itinerary">${sections.slice(1).map((s, i) => `<a href="#${s[0]}"><span class="num">${String(i + 1).padStart(2, '0')}</span>${icon(s[2])}<span><strong>${s[1]}</strong><small>${s[3]}</small></span><span class="arrow">${icon('arrow')}</span></a>`).join('')}</div>`,
    timeline: (print = false) => `${head('01 / CHRONOLOGY', 'Incident timeline', 'Explore the key dates of the two attacks and the recovery.')}${print ? events.map(e => panel(e[0] + ' — ' + e[1], `<p>${e[2]} ${cite(...e.slice(3))}</p>`)).join('') : `<div class="timeline-layout"><div class="timeline-tabs">${events.map((e, i) => `<button data-timeline="${i}" class="${state.timeline === i ? 'active' : ''}" aria-pressed="${state.timeline === i}"><strong>${e[0]}</strong><span class="small">${e[1]}</span></button>`).join('')}</div><div class="panel timeline-detail" aria-live="polite">${eventDetail()}</div></div>`}<div class="grid">${panel('First intrusion', `<p>Data exposure was associated with the initial incident. ${cite(1)}</p>`)}${panel('Second intrusion', `<p>The company reported no further data access or theft from the May 7 event. ${cite(1)}</p>`)}</div>`,
    attack: (print = false) => `${head('02 / WS-2', 'Anatomy of the attack', 'Cross-site scripting (XSS) happens when a website mistakenly runs untrusted content as code.')}<div class="panel">${tag('Reported by Instructure', 'confirmed')}<h2>What happened at Canvas?</h2><p>Instructure identified XSS flaws and unauthorized elevated access associated with its Free-for-Teacher environment. A second flaw enabled renewed access in May. ${cite(1, 2)}</p><p class="small">This diagram explains the basic idea behind XSS.</p>${print ? steps.map((s, i) => `<h3>${i + 1}. ${s[0]}</h3><p>${s[1]}</p>`).join('') : `<div class="flow">${steps.map((s, i) => `<button data-step="${i}" class="${i === state.step ? 'active' : ''}" aria-pressed="${i === state.step}"><span>0${i + 1}</span>${s[0]}</button>`).join('')}</div><div aria-live="polite"><h3>${steps[state.step][0]}</h3><p>${steps[state.step][1]}</p></div>`}</div>${xssDemo(print)}`,
    failures: () => `${head('03 / SECURITY ANALYSIS', 'What went wrong?', 'Analyze the incident using confidentiality, integrity and availability — the CIA triad.')}<div class="grid three">${panel('C / Confidentiality', `<p>Personal and course-related information was exposed in the initial event. ${cite(1)}</p>`)}${panel('I / Integrity', `<p>Unauthorized page changes undermined trust in the platform interface. ${cite(1)}</p>`)}${panel('A / Availability', `<p>Maintenance mode interrupted access during an important academic period. ${cite(1, 3)}</p>`)}</div><div class="section-title"><h2>Defensive lessons</h2>${tag('Analysis', 'analysis')}</div><div class="grid">${panel('Unsafe content handling', `<p>Use context-specific encoding and vetted sanitization for rich text. ${cite(5)}</p>`)}${panel('Privilege boundaries', `<p>Limit administrative privileges and isolate access across tenants. This limits the damage if an account is compromised.</p>`)}${panel('Incomplete remediation', `<p>Test related features for similar flaws; a single patch is not a complete review.</p>`)}${panel('Defense in depth', `<p>Use a restrictive content security policy as an additional layer, not a replacement for safe rendering. ${cite(7)}</p>`)}</div><div class="section-title"><h2>Data scope</h2>${tag('Reported by Instructure', 'confirmed')}</div><div class="grid">${panel('Information involved', `<p>Names or usernames, email addresses, course and enrollment details, and communications were among the reported categories. ${cite(1)}</p>`)}${panel('Core learning data', `<p>Instructure stated that course content, submissions and credentials were not compromised. Individual exposure should be checked through official notices. ${cite(1)}</p>`)}</div>`,
    response: (print = false) => `${head('04 / RIP-4', 'Incident response', 'How should an organization contain a cyberattack, restore service and reduce the likelihood of recurrence?')}<div class="panel"><h2>Response lifecycle</h2>${print ? response.map(r => `<h3>${r[0]}</h3><p>${r[1]} ${cite(1, 2)}</p><p>Lesson: ${r[2]}</p>`).join('') : `<div class="tabs">${response.map((r, i) => `<button data-response="${i}" class="${state.response === i ? 'active' : ''}" aria-pressed="${state.response === i}">${r[0]}</button>`).join('')}</div><div aria-live="polite"><h3>${response[state.response][0]}</h3><p>${response[state.response][1]} ${cite(1, 2)}</p><div class="callout"><p><strong>Lesson:</strong> ${response[state.response][2]}</p></div></div>`}</div><div class="grid">${panel('What helped', `<p>Additional monitoring helped detect the second incident, and outside forensic expertise supported recovery. ${cite(1)}</p>`)}${panel('What could improve', `<p>Check related features for flaws, limit permissions, share regular updates and test backup plans.</p>`)}</div><div class="callout"><p><strong>Discussion:</strong> When is taking an educational platform offline justified, and what alternative channels should universities prepare?</p></div>`,
    risk: (print = false) => `${head('05 / RISK MANAGEMENT', 'Who bears the cost?', 'Cyber insurance can help cover the cost of a cyberattack. It does not prevent attacks. The examples below explain insurance generally.')}<div class="panel"><h2>Four ways to manage risk</h2>${print ? riskItems.map(r => `<h3>${r[0]}</h3><p>${r[1]}</p>`).join('') : `<div class="tabs">${riskItems.map((r, i) => `<button data-risk="${i}" class="${state.risk === i ? 'active' : ''}" aria-pressed="${state.risk === i}">${r[0]}</button>`).join('')}</div><div aria-live="polite"><h3>${riskItems[state.risk][0]}</h3><p>${riskItems[state.risk][1]}</p></div>`}</div><div class="grid">${panel('Potential coverage', '<p>Depending on policy terms: incident investigation, recovery, interruption losses, legal costs, notification and certain extortion-related costs.</p>')}${panel('What insurance cannot do', '<p>Undo privacy harm, guarantee a safe restoration, prevent a vulnerability or prove that stolen information has been destroyed.</p>')}</div>`,
    protect: (print = false) => `${head('06 / STUDENT ACTION PLAN', 'Protect yourself.', 'Students cannot patch Canvas, but they can reduce account risk and prepare for disruption.')}<div class="panel"><h2>Personal readiness checklist</h2>${print ? '' : `<span class="small" id="checkCount">${state.checks.size} of ${checklist.length} completed</span><div class="progress"><div id="checkBar" style="width:${state.checks.size / checklist.length * 100}%"></div></div>`}${checklist.map((c, i) => `<label class="check-row">${print ? '•' : `<input type="checkbox" data-check="${i}" ${state.checks.has(i) ? 'checked' : ''}>`}<span><strong>${c[0]}</strong><span class="small">${c[1]}</span></span></label>`).join('')}</div><div class="callout"><p><strong>Remember:</strong> MFA protects accounts from many credential attacks, but it does not fix a service-provider XSS vulnerability. ${cite(5, 6)}</p></div>`,
    quiz: (print = false) => `${head('07 / KNOWLEDGE CHECK', 'Test your understanding.', 'Apply the concepts from WS-2 and RIP-4. Every answer includes an explanation.')} ${print ? qs.map((q, i) => panel(`${i + 1}. ${q[0]}`, `<p><strong>Answer:</strong> ${q[1][q[2]]}</p><p>${q[3]}</p>`)).join('') : quizBody()}`,
    sources: () => `${head('08 / EVIDENCE', 'Sources', 'Official incident updates, independent reporting and cybersecurity guides.')}${refs.map((r, i) => `<article class="panel ref"><span class="small">SOURCE ${String(i + 1).padStart(2, '0')}</span><h3>${r[0]}</h3><p>${r[2]}</p><a href="${r[1]}" target="_blank" rel="noopener noreferrer">Open original source ↗</a><div class="small print-only">${r[1]}</div></article>`).join('')}<p class="small">External references require internet access. The website works offline.</p>`
};

// Risk management options
const riskItems = [
    ['Avoid', 'Remove or discontinue an activity that creates unacceptable risk. Example: retire a vulnerable feature.'], ['Mitigate', 'Reduce likelihood or impact through security controls, testing and monitoring.'], ['Transfer', 'Use cyber insurance or contracts to share financial losses. The organization still faces disruption and reputational damage.'], ['Accept', 'Choose to live with the remaining risk when it is acceptable.']
];

const demoDefault = '<b>Hello, student!</b>';

// XSS demonstration
function escapeText(value) {
    return String(value).replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

// Only known formatting tags are interpreted; all other input remains text.
function demoMarkup(value) {
    return escapeText(value).replace(/&lt;(\/?)(b|strong|i|em|u)&gt;/gi, (_, slash, tag) => '<' + slash + tag.toLowerCase() + '>');
}

function xssDemo(print) {
    const value = print ? demoDefault : state.demoInput;
    const result = print ? demoDefault : state.demoResult;
    return `<div class="panel"><h2>XSS Interactive Demo</h2><p>See how websites can interpret the same user input differently.</p>${print ? '' : `<label class="demo-label" for="xssInput">User input</label><input class="demo-input" id="xssInput" type="text" maxlength="300" value="${escapeText(value)}" spellcheck="false"><div class="demo-actions"><button class="primary" id="compareXss">Compare outputs</button><button id="resetXss">Reset</button></div>`}<div class="simulation"><div class="sim-screen"><div class="sim-bar bad">UNSAFE RENDERING</div><div class="sim-body"><div class="demo-output" id="unsafeOutput">${result === null ? 'Awaiting input' : demoMarkup(result)}</div><p class="small">Interprets HTML markup.</p></div></div><div class="sim-screen"><div class="sim-bar good">SECURE RENDERING</div><div class="sim-body"><div class="demo-output" id="secureOutput">${result === null ? 'Awaiting input' : escapeText(result)}</div><p class="small">Displays input as plain text.</p></div></div></div><p class="small" style="margin-top:14px">Try bold, italic or underlined text to see the difference. If a website interprets untrusted input as code, it may be vulnerable to XSS. ${cite(5)}</p></div>`;
}

function compareXss() {
    const input = document.querySelector('#xssInput');
    if (!input)
        return;
    state.demoInput = input.value;
    state.demoResult = input.value;
    document.querySelector('#unsafeOutput').innerHTML = demoMarkup(input.value);
    document.querySelector('#secureOutput').textContent = input.value;
}

// Timeline and quiz rendering
function eventDetail() {
    let e = events[state.timeline];
    return `<div class="date">${e[0]} · 2026</div>${tag('Reported milestone', 'confirmed')}<h2 style="margin-top:14px">${e[1]}</h2><p>${e[2]} ${cite(...e.slice(3))}</p><p class="small">Milestone ${state.timeline + 1} of ${events.length}</p>`;
}

function quizBody() {
    let score = state.answers.reduce((a, v, i) => a + (v === qs[i][2] ? 1 : 0), 0), answered = state.answers.filter(v => v !== null).length;
    if (state.q === qs.length)
        return `<div class="panel"><div class="eyebrow">Assessment complete</div><div class="metric">${score} / ${qs.length}</div><h2>${score === qs.length ? 'Excellent work.' : 'Review your results.'}</h2>${qs.map((q, i) => `<p><strong class="${state.answers[i] === q[2] ? 'good' : 'bad'}">${state.answers[i] === q[2] ? '✓' : '✗'} ${i + 1}. ${q[0]}</strong><br>${q[3]}</p>`).join('')}<button class="primary" id="restart">Try again</button></div>`;
    let q = qs[state.q], a = state.answers[state.q];
    return `<div class="panel"><div class="small">QUESTION ${state.q + 1} OF ${qs.length} · ${answered} ANSWERED</div><div class="progress"><div style="width:${answered / qs.length * 100}%"></div></div><h2>${q[0]}</h2>${q[1].map((o, i) => `<button class="choice ${a !== null ? (i === q[2] ? 'correct' : i === a ? 'incorrect' : '') : ''}" data-answer="${i}" ${a !== null ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${o}</button>`).join('')}${a !== null ? `<div class="callout" aria-live="polite"><p><strong class="${a === q[2] ? 'good' : 'bad'}">${a === q[2] ? 'Correct!' : 'Not quite.'}</strong> ${q[3]}</p></div>` : ''}<div style="display:flex;justify-content:space-between;margin-top:18px"><button id="qprev" ${state.q === 0 ? 'disabled' : ''}>Previous</button><button class="primary" id="qnext" ${a === null ? 'disabled' : ''}>${state.q === qs.length - 1 ? 'See results' : 'Next question'} →</button></div></div>`;
}

// Navigation and page rendering
const main = document.querySelector('#main');

let current = 'home';

function render(focus = false) {
    const requested = location.hash.slice(1);
    current = sections.some(s => s[0] === requested) ? requested : 'home';
    const idx = sections.findIndex(s => s[0] === current);
    document.querySelector('#crumb').textContent = sections[idx][1];
    document.querySelectorAll('#nav a').forEach(a => {
        const active = a.hash === '#' + current;
        a.classList.toggle('active', active);
        if (active)
            a.setAttribute('aria-current', 'page');
        else
            a.removeAttribute('aria-current');
    });
    main.innerHTML = pages[current]() + `<div class="pager">${idx > 0 ? `<a href="#${sections[idx - 1][0]}">← ${sections[idx - 1][1]}</a>` : '<span></span>'}${idx < sections.length - 1 ? `<a href="#${sections[idx + 1][0]}">${sections[idx + 1][1]} →</a>` : ''}</div>`;
    if (focus) {
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
    }
}

function update(selector) {
    render();
    const el = main.querySelector(selector);
    if (el)
        el.focus({ preventScroll: true });
}

document.querySelector('#nav').innerHTML = sections.map(s => `<a href="#${s[0]}" title="${s[1]}" aria-label="${s[1]}">${icon(s[2])}<span class="nav-label">${s[1]}</span></a>`).join('');

document.querySelectorAll('[data-icon]').forEach(e => e.innerHTML = icon(e.dataset.icon));

function closeMenu() {
    document.body.classList.remove('menu-open');
    document.querySelector('#mobileMenu').setAttribute('aria-expanded', 'false');
}

window.addEventListener('hashchange', () => {
    closeMenu();
    render(true);
});

document.querySelector('#nav').addEventListener('click', () => closeMenu());

document.querySelector('#collapse').addEventListener('click', () => {
    const c = document.body.classList.toggle('collapsed');
    document.querySelector('#collapse').setAttribute('aria-expanded', String(!c));
});

document.querySelector('#mobileMenu').addEventListener('click', () => {
    const v = document.body.classList.toggle('menu-open');
    document.querySelector('#mobileMenu').setAttribute('aria-expanded', String(v));
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape')
        closeMenu();
});

document.addEventListener('click', e => {
    if (document.body.classList.contains('menu-open') && !e.target.closest('#sidebar,#mobileMenu'))
        closeMenu();
});

// Interactive controls
main.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.disabled)
        return;
    for (const k of [
        'timeline', 'step', 'response', 'risk'
    ])
        if (k in b.dataset) {
            state[k] = Number(b.dataset[k]);
            update(`[data-${k}="${state[k]}"]`);
            return;
        }
    if (b.id === 'compareXss') {
        compareXss();
        return;
    }
    if (b.id === 'resetXss') {
        state.demoInput = demoDefault;
        state.demoResult = null;
        update('#xssInput');
        return;
    }
    if ('answer' in b.dataset && state.answers[state.q] === null) {
        state.answers[state.q] = Number(b.dataset.answer);
        update('#qnext');
    }
    if (b.id === 'qnext' && state.answers[state.q] !== null) {
        state.q++;
        render();
        main.focus();
    }
    if (b.id === 'qprev' && state.q > 0) {
        state.q--;
        render();
        main.focus();
    }
    if (b.id === 'restart') {
        state.answers.fill(null);
        state.q = 0;
        render();
        main.focus();
    }
});

main.addEventListener('change', e => {
    if ('check' in e.target.dataset) {
        let i = Number(e.target.dataset.check);
        if (e.target.checked)
            state.checks.add(i);
        else
            state.checks.delete(i);
        document.querySelector('#checkCount').textContent = `${state.checks.size} of ${checklist.length} completed`;
        document.querySelector('#checkBar').style.width = state.checks.size / checklist.length * 100 + '%';
    }
});

// Print and PDF export
let printing = false;

window.addEventListener('beforeprint', () => {
    if (printing)
        return;
    printing = true;
    main.innerHTML = sections.map(s => `<section class="print-section">${pages[s[0]](true)}</section>`).join('');
});

window.addEventListener('afterprint', () => {
    printing = false;
    render();
});

document.querySelector('#print').addEventListener('click', () => window.print());

render();

main.addEventListener('input', e => {
    if (e.target.id === 'xssInput')
        state.demoInput = e.target.value;
});

main.addEventListener('keydown', e => {
    if (e.target.id === 'xssInput' && e.key === 'Enter') {
        e.preventDefault();
        compareXss();
    }
});

// Vault opening animation
const intro = document.querySelector('#intro');

if (intro) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dismiss = () => {
        if (intro.classList.contains('intro-out'))
            return;
        intro.classList.add('intro-out');
        setTimeout(() => intro.remove(), 2400);
    };
    if (reduced) {
        intro.remove();
    }
    else {
        setTimeout(dismiss, 4000);
        intro.addEventListener('click', dismiss, { once: true });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape')
                dismiss();
        }, { once: true });
    }
}
