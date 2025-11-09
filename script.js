"use strict";

const FAST_COMMANDS = ["projects", "skills", "experience"];
const INSTANT_COMMANDS = ["help"];

const screen = document.getElementById("screen");
const input = document.getElementById("cmd");
const btnClear = document.getElementById("btn-clear");
const btnTheme = document.getElementById("btn-theme");

let history = [];
let historyIndex = -1;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const escapeHtml = (str = "") =>
  str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const scrollToBottom = () => (screen.scrollTop = screen.scrollHeight);

const print = (html) => {
  const line = document.createElement("div");
  line.className = "out";
  line.innerHTML = html;
  screen.appendChild(line);
  scrollToBottom();
};

const printLines = (lines) => lines.forEach((l) => print(l));

async function typeOutLines(lines, speed = 25, showCaret = true) {
  const node = document.createElement("div");
  node.className = "out";
  screen.appendChild(node);

  const text = Array.isArray(lines) ? lines.join("\n") : lines;
  let visible = "";
  let i = 0;

  while (i < text.length) {
    const char = text[i];
    if (char === "<") {
      const tagEnd = text.indexOf(">", i);
      visible += text.slice(i, tagEnd + 1);
      i = tagEnd;
    } else {
      visible += char;
      await sleep(speed);
    }
    node.innerHTML = visible + (showCaret ? '<span class="caret"></span>' : "");
    scrollToBottom();
    i++;
  }

  node.innerHTML = text;
  scrollToBottom();
}

async function initTerminal(reboot = false) {
  screen.innerHTML = "";
  await typeOutLines(reboot ? "Rebooting" : "Booting AntonOS...");
  await typeOutLines(
    reboot ? "" : "Initializing modules: Student, Developer, Judo Athlete"
  );
  await typeOutLines("Ready. Type “help” to explore.");
  print("");
}

const getContactLines = () => {
  const p = DATA.profile;
  return [
    "Contact:",
    `• Email: <a class="link" href="mailto:${p.email}">${p.email}</a>`,
    `• Website: <a class="link" href="${p.website}" target="_blank">${p.website}</a>`,
  ];
};

const getSocialLines = () => {
  const s = DATA.profile.socials;
  return Object.entries(s).map(
    ([key, url]) =>
      `• ${
        key[0].toUpperCase() + key.slice(1)
      }: <a class="link" href="${url}" target="_blank">${url}</a>`
  );
};

const getSocialMap = () => {
  const s = DATA.profile.socials;
  const p = DATA.profile;
  return {
    github: s.github,
    linkedin: s.linkedin,
    leetcode: s.leetcode,
    site: p.website,
    website: p.website,
    mail: `mailto:${p.email}`,
  };
};

const projectLink = (url) =>
  url && url !== "#"
    ? `<p style="margin-top:8px"><a class="link" href="${url}" target="_blank" rel="noopener">Open ↗</a></p>`
    : "";

const handlers = {
  help() {
    const cmds = DATA.commands;
    const cols = 4;
    const perCol = Math.ceil(cmds.length / cols);
    let formatted = "";

    for (let i = 0; i < perCol; i++) {
      for (let j = 0; j < cols; j++) {
        const cmd = cmds[i + j * perCol];
        if (cmd)
          formatted += `<span class="accent">${cmd.padEnd(14, " ")}</span>`;
      }
      formatted += "\n";
    }

    return ["Available commands:", `<pre>${formatted}</pre>`, ""];
  },

  about() {
    const p = DATA.profile;
    return [
      `${p.name} — ${p.title}`,
      `${p.location}`,
      "",
      `${p.about}`,
      "Try <span class='accent'>projects</span> or <span class='accent'>skills</span>.\n",
    ];
  },

  skills() {
    const makeGroup = (title, items) => `
      <div class="skills-group">
        <div class="skills-title muted">${title}:</div>
        <div class="skills-list">
          ${items
            .map(
              (s) => `
              <div class="skill">
                <img src="${s.logo}" alt="${s.name} logo">
                <span>${s.name}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>`;

    const s = DATA.skills;
    const html = `<div class="skills-wrapper">
      ${makeGroup("Languages", s.languages)}
      ${makeGroup("Frontend", s.frontend)}
      ${makeGroup("Backend", s.backend)}
      ${makeGroup("Databases", s.databases)}
    </div>`;
    return ["Skills:", html];
  },

  projects() {
    const cards = DATA.projects
      .map(
        (p, i) => `
        <div class="card project-card" style="opacity:0" data-index="${i}">
          <h4 class="project-title"></h4>
          <p class="project-desc"></p>
          <div class="tags"></div>
          ${projectLink(p.url)}
        </div>`
      )
      .join("");
    return ["Projects:", `<div class="cards">${cards}</div>`];
  },
  education() {
    return [
      "Education:",
      ...DATA.education.map(
        (e) =>
          `• <a href="${e.url}" target="_blank" class="link">${
            e.school
          }</a> — ${e.degree} <span class="muted">(${e.years})</span>${
            e.note ? `\n   - ${e.note}` : ""
          }`
      ),
    ];
  },
  experience() {
    return [
      "Experience:",
      ...DATA.experience.map((e) => {
        const details = e.desc.map((d) => `   - ${d}`).join("\n");
        return `• <strong>${e.title}</strong> — ${
          e.url
            ? `<a href="${e.url}" target="_blank" class="link">${e.company}</a>`
            : e.company
        } <span class="muted">(${e.years})</span>\n${details}`;
      }),
    ];
  },

  hobbies() {
    return [
      "Hobbies:",
      ...DATA.hobbies.map(
        (h) => `• <span class="accent">${h.name}</span>\n  ${h.desc}`
      ),
    ];
  },

  contact() {
    return getContactLines();
  },

  links() {
    return ["Links:", ...getSocialLines()];
  },
  languages() {
    return [
      "Languages:",
      ...DATA.languages.map((l) => `• <strong>${l.name}</strong> — ${l.level}`),
    ];
  },
  certs() {
    return [
      "Certifications:",
      ...DATA.certifications.map(
        (c) =>
          `• <strong>${c.name}</strong> <span class="muted">(${c.year})</span>`
      ),
    ];
  },

  date() {
    return [new Date().toString()];
  },

  echo(_, allArgs) {
    return [escapeHtml(allArgs.join(" "))];
  },

  async clear() {
    await initTerminal(true);
    return [];
  },

  theme() {
    document.documentElement.classList.toggle("light");
    return ["Theme toggled."];
  },
  history() {
    return history.length
      ? ["History:", ...history.map((h, i) => `${i + 1}: ${h}`)]
      : ["History is empty."];
  },

  sudo() {
    return [
      '<span class="err">Permission denied:</span> sudo privileges require admin access.',
    ];
  },

  open(args) {
    const target = (args[0] || "").toLowerCase();
    const map = getSocialMap();
    if (map[target]) {
      window.open(map[target], "_blank", "noopener");
      return [`Opening <span class="accent">${target}</span>...`];
    }
    return ["Usage: open &lt;github|linkedin|leetcode|site|mail&gt;"];
  },
};

function autocomplete(value) {
  const words = DATA.commands;
  if (!value) return "";
  const matches = words.filter((w) => w.startsWith(value));
  if (matches.length === 1) return matches[0];
  if (matches.length > 1) {
    print(matches.map((m) => `  ${m}`).join("\n"));
    return value;
  }
  return value;
}

function getTypingSpeed(cmd) {
  if (INSTANT_COMMANDS.includes(cmd)) return 0;
  if (FAST_COMMANDS.includes(cmd)) return 1;
  return 15;
}

async function handleKeyDown(e) {
  const value = input.value;
  if (e.key === "Enter") {
    e.preventDefault();

    const raw = value.trim();
    if (!raw) return;

    print(`<span class="muted">anton@os</span>:~$ ${escapeHtml(raw)}`);
    history.push(raw);
    historyIndex = history.length;
    input.value = "";

    const [cmd, ...args] = raw.split(/\s+/);
    const cmdLower = cmd?.toLowerCase();
    const handler = handlers[cmdLower];

    if (!handler) {
      await typeOutLines(
        [
          `<span class="warn">Command not found:</span> ${escapeHtml(
            cmd
          )}. Try <span class="accent">help</span>.`,
        ],
        10
      );
      return;
    }

    const output = handler(args, raw.split(/\s+/));
    if (!Array.isArray(output)) return;

    const speed = getTypingSpeed(cmdLower);
    if (speed === 0) printLines(output);
    else await typeOutLines(output, speed, cmdLower !== "projects");

    if (cmdLower === "projects") {
      const containers = screen.querySelectorAll(".cards");
      const lastContainer = containers[containers.length - 1];
      if (lastContainer) await animateProjectCards(lastContainer, 8);
    }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (historyIndex > 0) input.value = history[--historyIndex];
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (historyIndex < history.length - 1)
      input.value = history[++historyIndex];
    else input.value = "";
  } else if (e.key === "Tab") {
    e.preventDefault();
    input.value = autocomplete(value);
  }
}

async function animateProjectCards(container, speed = 10) {
  const cards = container.querySelectorAll(".project-card");

  cards.forEach((c) => {
    c.style.transition = "opacity 0.4s ease";
    requestAnimationFrame(() => (c.style.opacity = 1));
  });

  const tasks = Array.from(cards).map(async (card) => {
    const index = parseInt(card.dataset.index);
    const p = DATA.projects[index];
    if (!p) return;

    const titleEl = card.querySelector(".project-title");
    const descEl = card.querySelector(".project-desc");
    const tagsEl = card.querySelector(".tags");

    for (let i = 0; i < p.name.length; i++) {
      titleEl.textContent = p.name.slice(0, i + 1);
      await sleep(speed);
    }

    for (let i = 0; i < p.desc.length; i++) {
      descEl.textContent = p.desc.slice(0, i + 1);
      await sleep(speed / 1.5);
    }

    tagsEl.innerHTML = p.tags
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");
  });

  await Promise.all(tasks);
}

initTerminal();
input.focus();
window.addEventListener("click", () => input.focus());
btnClear.addEventListener("click", () => handlers.clear());
btnTheme.addEventListener("click", () => print(handlers.theme().join("\n")));
input.addEventListener("keydown", handleKeyDown);
