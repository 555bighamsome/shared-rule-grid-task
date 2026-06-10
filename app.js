const CONDITIONS = [
  ["__disabled__", "Do not use this condition", "Optional"],
  ["target_up", "My target is above me", "Target direction"],
  ["target_down", "My target is below me", "Target direction"],
  ["target_left", "My target is to my left", "Target direction"],
  ["target_right", "My target is to my right", "Target direction"],
  ["wall_up", "A wall or edge is above me", "Wall or edge"],
  ["wall_down", "A wall or edge is below me", "Wall or edge"],
  ["wall_left", "A wall or edge is to my left", "Wall or edge"],
  ["wall_right", "A wall or edge is to my right", "Wall or edge"],
  ["agent_up", "Another robot is above me", "Other robots"],
  ["agent_down", "Another robot is below me", "Other robots"],
  ["agent_left", "Another robot is to my left", "Other robots"],
  ["agent_right", "Another robot is to my right", "Other robots"],
];

const ACTIONS = [
  ["up", "Move up"],
  ["down", "Move down"],
  ["left", "Move left"],
  ["right", "Move right"],
  ["wait", "Wait"],
];

const DEFAULT_ACTIONS = [["__unset__", "Choose action"], ...ACTIONS];

const CONDITION_LABELS = Object.fromEntries(CONDITIONS.map(([value, label]) => [value, label]));
const ACTION_LABELS = Object.fromEntries(ACTIONS.map(([value, label]) => [value, label]));
ACTION_LABELS.__unset__ = "Choose action";

const DIRS = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
  wait: [0, 0],
};

const LEVELS = [
  {
    id: "practice_single_right",
    label: "Practice 1: Single robot target",
    family: "Practice",
    width: 5,
    height: 3,
    walls: [],
    agents: [{ start: [0, 1], target: [4, 1] }],
    maxSteps: 6,
  },
  {
    id: "control_parallel_right_5",
    label: "Practice 2: Two robots, same direction",
    family: "Practice",
    width: 5,
    height: 5,
    walls: [],
    agents: [
      { start: [0, 1], target: [4, 1] },
      { start: [0, 3], target: [4, 3] },
    ],
    maxSteps: 8,
  },
  {
    id: "control_opposite_edges_6",
    label: "Practice 3: Use target direction",
    family: "Practice",
    width: 6,
    height: 6,
    walls: [],
    agents: [
      { start: [0, 0], target: [5, 0] },
      { start: [5, 5], target: [0, 5] },
    ],
    maxSteps: 10,
  },
  {
    id: "open_offset_4x4_a",
    label: "Trial 1: Small offset routes",
    family: "Experiment",
    width: 4,
    height: 4,
    walls: [],
    agents: [
      { start: [0, 3], target: [2, 2] },
      { start: [1, 3], target: [3, 0] },
    ],
    maxSteps: 12,
  },
  {
    id: "open_offset_4x4_a__rot90",
    label: "Trial 2: Rotated offset routes",
    family: "Experiment",
    width: 4,
    height: 4,
    walls: [],
    agents: [
      { start: [0, 0], target: [1, 2] },
      { start: [0, 1], target: [3, 3] },
    ],
    maxSteps: 12,
  },
  {
    id: "staggered_wait_5x5_a__flip_h",
    label: "Trial 3: Staggered routes, leftward",
    family: "Experiment",
    width: 5,
    height: 5,
    walls: [
      [0, 0],
      [4, 1],
    ],
    agents: [
      { start: [4, 2], target: [1, 2] },
      { start: [4, 3], target: [2, 1] },
    ],
    maxSteps: 12,
  },
  {
    id: "staggered_wait_5x5_a",
    label: "Trial 4: Staggered routes, rightward",
    family: "Experiment",
    width: 5,
    height: 5,
    walls: [
      [4, 0],
      [0, 1],
    ],
    agents: [
      { start: [0, 2], target: [3, 2] },
      { start: [0, 3], target: [2, 1] },
    ],
    maxSteps: 12,
  },
  {
    id: "staggered_wait_5x5_b",
    label: "Trial 5: High local-search cost, offset route",
    family: "Experiment",
    width: 5,
    height: 5,
    walls: [[3, 0]],
    agents: [
      { start: [2, 0], target: [0, 2] },
      { start: [4, 3], target: [2, 2] },
    ],
    maxSteps: 12,
  },
  {
    id: "staggered_wait_5x5_b__rot90",
    label: "Trial 6: Higher local-search cost, rotated route",
    family: "Experiment",
    width: 5,
    height: 5,
    walls: [[4, 3]],
    agents: [
      { start: [4, 2], target: [2, 0] },
      { start: [1, 4], target: [2, 2] },
    ],
    maxSteps: 12,
  },
  {
    id: "passing_easy_w4_wall1_0",
    label: "Trial 7: Narrow passage interaction",
    family: "Experiment",
    width: 4,
    height: 3,
    walls: [[1, 0]],
    agents: [
      { start: [0, 1], target: [3, 1] },
      { start: [3, 1], target: [0, 1] },
    ],
    maxSteps: 11,
  },
  {
    id: "agent_avoid_4x4_a",
    label: "Trial 8: Avoid another robot",
    family: "Experiment",
    width: 4,
    height: 4,
    walls: [],
    agents: [
      { start: [0, 2], target: [3, 2] },
      { start: [1, 3], target: [3, 1] },
    ],
    maxSteps: 13,
  },
  {
    id: "staggered_wait_5x5_c",
    label: "Backup: Larger offset routes",
    family: "Experiment",
    width: 5,
    height: 5,
    walls: [],
    agents: [
      { start: [0, 4], target: [3, 3] },
      { start: [2, 4], target: [4, 0] },
    ],
    maxSteps: 12,
  },
  {
    id: "passing_w5_h3_wall1_0",
    label: "Backup: Classic narrow passage",
    family: "Experiment",
    width: 5,
    height: 3,
    walls: [[1, 0]],
    agents: [
      { start: [0, 1], target: [4, 1] },
      { start: [4, 1], target: [0, 1] },
    ],
    maxSteps: 12,
  },
];

const LEVEL_GUIDANCE = {
  practice_single_right: {
    candidate: { rules: [], default: "right" },
    repairs: [],
  },
  control_parallel_right_5: {
    candidate: { rules: [], default: "right" },
    repairs: [],
  },
  control_opposite_edges_6: {
    candidate: { rules: [{ condition: "target_left", action: "left" }], default: "right" },
    repairs: [],
  },
  staggered_wait_5x5_c: {
    candidate: { rules: [{ condition: "target_up", action: "up" }], default: "right" },
    repairs: [
      {
        label: "Handle up first, then left, otherwise move right",
        policy: {
          rules: [
            { condition: "target_up", action: "up" },
            { condition: "target_left", action: "left" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait if another robot is on the right",
        policy: {
          rules: [
            { condition: "target_up", action: "up" },
            { condition: "agent_right", action: "wait" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait if another robot is above",
        policy: {
          rules: [
            { condition: "target_up", action: "up" },
            { condition: "agent_up", action: "wait" },
          ],
          default: "right",
        },
      },
    ],
  },
  passing_w5_h3_wall0_0: {
    candidate: { rules: [{ condition: "target_left", action: "left" }], default: "right" },
    repairs: [
      {
        label: "Move down first when near the upper wall",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "wall_up", action: "down" },
            { condition: "target_right", action: "right" },
          ],
          default: "up",
        },
      },
      {
        label: "Wait if another robot is on the right",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "agent_right", action: "wait" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait when the upper wall is nearby",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "wall_up", action: "wait" },
          ],
          default: "right",
        },
      },
    ],
  },
  passing_w5_h3_wall0_2: {
    candidate: { rules: [{ condition: "target_left", action: "left" }], default: "right" },
    repairs: [
      {
        label: "Move up first when near the lower wall",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "wall_down", action: "up" },
            { condition: "target_right", action: "right" },
          ],
          default: "down",
        },
      },
      {
        label: "Wait if another robot is on the right",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "agent_right", action: "wait" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait when the lower wall is nearby",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "wall_down", action: "wait" },
          ],
          default: "right",
        },
      },
    ],
  },
  passing_w5_h3_wall1_0: {
    candidate: { rules: [{ condition: "target_left", action: "left" }], default: "right" },
    repairs: [
      {
        label: "Move down first when near the upper wall",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "wall_up", action: "down" },
            { condition: "target_right", action: "right" },
          ],
          default: "up",
        },
      },
      {
        label: "Wait if another robot is on the right",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "agent_right", action: "wait" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait when the upper wall is nearby",
        policy: {
          rules: [
            { condition: "target_left", action: "left" },
            { condition: "wall_up", action: "wait" },
          ],
          default: "right",
        },
      },
    ],
  },
  crossing_s5_0: {
    candidate: { rules: [{ condition: "target_down", action: "down" }], default: "right" },
    repairs: [
      {
        label: "Move around the crossing point",
        policy: {
          rules: [
            { condition: "wall_down", action: "left" },
            { condition: "wall_right", action: "down" },
            { condition: "wall_up", action: "right" },
          ],
          default: "up",
        },
      },
      {
        label: "Wait if another robot is above",
        policy: {
          rules: [
            { condition: "target_down", action: "down" },
            { condition: "agent_up", action: "wait" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait if another robot is on the right",
        policy: {
          rules: [
            { condition: "target_down", action: "down" },
            { condition: "agent_right", action: "wait" },
          ],
          default: "right",
        },
      },
    ],
  },
  staggered_wait_5x5_a: {
    candidate: { rules: [{ condition: "target_right", action: "right" }], default: "up" },
    repairs: [
      {
        label: "Target up: Up; else Wait",
        policy: {
          rules: [
            { condition: "target_right", action: "right" },
            { condition: "target_up", action: "up" },
          ],
          default: "wait",
        },
      },
      {
        label: "Wait if another robot is above",
        policy: {
          rules: [
            { condition: "target_right", action: "right" },
            { condition: "agent_up", action: "wait" },
          ],
          default: "up",
        },
      },
      {
        label: "Wait if another robot is below",
        policy: {
          rules: [
            { condition: "target_right", action: "right" },
            { condition: "agent_down", action: "wait" },
          ],
          default: "up",
        },
      },
    ],
  },
  staggered_agent_avoid_5x5: {
    candidate: { rules: [{ condition: "target_up", action: "up" }], default: "right" },
    repairs: [
      {
        label: "Move right if another robot is above or below",
        policy: {
          rules: [
            { condition: "target_up", action: "up" },
            { condition: "agent_up", action: "right" },
            { condition: "agent_down", action: "right" },
          ],
          default: "left",
        },
      },
      {
        label: "Wait if another robot is above",
        policy: {
          rules: [
            { condition: "target_up", action: "up" },
            { condition: "agent_up", action: "wait" },
          ],
          default: "right",
        },
      },
      {
        label: "Wait if another robot is below",
        policy: {
          rules: [
            { condition: "target_up", action: "up" },
            { condition: "agent_down", action: "wait" },
          ],
          default: "right",
        },
      },
    ],
  },
};

const state = {
  level: LEVELS[0],
  positions: [],
  step: 0,
  timer: null,
  running: false,
  trialLog: [],
  policyLog: [],
  runCount: 0,
  coachMessage: null,
  prediction: null,
  showRepair: false,
  ruleDraft: {
    rules: [],
    default: "__unset__",
  },
};

const els = {
  board: document.querySelector("#board"),
  levelSelect: document.querySelector("#levelSelect"),
  ruleRows: document.querySelector("#ruleRows"),
  defaultActionSlot: document.querySelector("#defaultActionSlot"),
  addRuleBtn: document.querySelector("#addRuleBtn"),
  dslPreview: document.querySelector("#dslPreview"),
  trialStatus: document.querySelector("#trialStatus"),
  stepCounter: document.querySelector("#stepCounter"),
  ruleComplexity: document.querySelector("#ruleComplexity"),
  robotInspector: document.querySelector("#robotInspector"),
  eventLog: document.querySelector("#eventLog"),
  runCount: document.querySelector("#runCount"),
  runBtn: document.querySelector("#runBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  coachText: null,
};

function key(pos) {
  return `${pos[0]},${pos[1]}`;
}

function samePos(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

function add(pos, dir) {
  return [pos[0] + dir[0], pos[1] + dir[1]];
}

function wallSet(level) {
  return new Set(level.walls.map(key));
}

function blockedStatic(level, pos) {
  return (
    pos[0] < 0 ||
    pos[1] < 0 ||
    pos[0] >= level.width ||
    pos[1] >= level.height ||
    wallSet(level).has(key(pos))
  );
}

function conditionHolds(condition, agentIndex, positions) {
  const level = state.level;
  const agent = level.agents[agentIndex];
  const pos = positions[agentIndex];
  const [x, y] = pos;
  const [tx, ty] = agent.target;

  if (condition === "__disabled__") return false;

  if (condition === "target_up") return ty < y;
  if (condition === "target_down") return ty > y;
  if (condition === "target_left") return tx < x;
  if (condition === "target_right") return tx > x;

  for (const action of ["up", "down", "left", "right"]) {
    const next = add(pos, DIRS[action]);
    if (condition === `wall_${action}`) return blockedStatic(level, next);
    if (condition === `agent_${action}`) {
      return positions.some((other, idx) => idx !== agentIndex && samePos(other, next));
    }
  }
  return false;
}

function currentPolicy() {
  if (!document.querySelector("#defaultActionSelect")) {
    return {
      rules: state.ruleDraft.rules.map((rule) => ({ ...rule })),
      default: state.ruleDraft.default,
    };
  }
  const rows = [...document.querySelectorAll(".rule-row")];
  const rules = rows.map((row) => ({
      condition: row.querySelector(".condition-select").value,
      action: row.querySelector(".action-select").value,
    }));
  const defaultAction = document.querySelector("#defaultActionSelect").value;
  return { rules, default: defaultAction };
}

function clonePolicy(policy) {
  return {
    rules: policy.rules.map((rule) => ({ ...rule })),
    default: policy.default,
  };
}

function setRuleDraft(policy) {
  state.ruleDraft = clonePolicy(policy);
  buildRuleEditor();
  render();
}

function syncRuleDraft() {
  const policy = currentPolicy();
  state.ruleDraft = {
    rules: policy.rules.map((rule) => ({ ...rule })),
    default: policy.default,
  };
}

function policyToHumanText(policy) {
  const lines = [];
  policy.rules.forEach((rule) => {
    lines.push(`If ${CONDITION_LABELS[rule.condition]}, then ${ACTION_LABELS[rule.action]}.`);
  });
  lines.push(`Otherwise, ${ACTION_LABELS[policy.default]}.`);
  return lines;
}

function policyReady(policy = currentPolicy()) {
  return policy.default !== "__unset__";
}

function chooseAction(policy, agentIndex, positions) {
  for (const rule of policy.rules) {
    if (conditionHolds(rule.condition, agentIndex, positions)) return rule.action;
  }
  return policy.default;
}

function explainChoice(policy, agentIndex, positions) {
  for (let i = 0; i < policy.rules.length; i += 1) {
    const rule = policy.rules[i];
    if (conditionHolds(rule.condition, agentIndex, positions)) {
      return {
        ruleIndex: i + 1,
        condition: rule.condition,
        action: rule.action,
        reason: `Special case ${i + 1} applies`,
      };
    }
  }
  return {
    ruleIndex: "else",
    condition: null,
    action: policy.default,
    reason: "Default",
  };
}

function proposeMove(pos, action) {
  if (!DIRS[action]) return pos;
  const intended = add(pos, DIRS[action]);
  return blockedStatic(state.level, intended) ? pos : intended;
}

function allAtTargets(positions) {
  return positions.every((pos, i) => samePos(pos, state.level.agents[i].target));
}

function simulateStep() {
  if (allAtTargets(state.positions)) return { success: true, failure: null };

  const policy = currentPolicy();
  const before = state.positions.map((p) => [...p]);
  const actions = before.map((_, i) => chooseAction(policy, i, before));
  const proposed = before.map((pos, i) => proposeMove(pos, actions[i]));
  const final = proposed.map((p) => [...p]);

  for (let i = 0; i < proposed.length; i += 1) {
    for (let j = i + 1; j < proposed.length; j += 1) {
      const sameCell = samePos(proposed[i], proposed[j]);
      const swap = samePos(proposed[i], before[j]) && samePos(proposed[j], before[i]);
      if (sameCell || swap) {
        final[i] = before[i];
        final[j] = before[j];
      }
    }
  }

  state.positions = final;
  state.step += 1;
  const noMovement = final.every((pos, i) => samePos(pos, before[i]));
  const success = allAtTargets(final);
  const timeout = state.step >= state.level.maxSteps && !success;
  const failure = success ? null : noMovement ? "deadlock" : timeout ? "timeout" : null;

  state.trialLog.push({
    t: state.step,
    positions: final.map((p) => [...p]),
    actions,
    policy,
    success,
    failure,
  });

  render();
  return { success, failure };
}

function renderBoard() {
  const level = state.level;
  els.board.style.gridTemplateColumns = `repeat(${level.width}, 1fr)`;
  els.board.style.gridTemplateRows = `repeat(${level.height}, 1fr)`;
  els.board.style.aspectRatio = `${level.width} / ${level.height}`;
  els.board.innerHTML = "";

  const walls = wallSet(level);
  for (let y = 0; y < level.height; y += 1) {
    for (let x = 0; x < level.width; x += 1) {
      const cell = document.createElement("div");
      cell.className = "cell";
      const pos = [x, y];
      if (walls.has(key(pos))) {
        cell.classList.add("wall");
        cell.innerHTML = `<span class="wall-mark">#</span>`;
      }

      level.agents.forEach((agent, idx) => {
        if (samePos(agent.target, pos)) {
          const dock = document.createElement("div");
          dock.className = `dock ${idx === 0 ? "a" : "b"}`;
          dock.title = `T${idx} target`;
          dock.innerHTML = `<span>T${idx}</span>`;
          cell.appendChild(dock);
        }
      });

      state.positions.forEach((robotPos, idx) => {
        if (samePos(robotPos, pos)) {
          const robot = document.createElement("div");
          const parked = samePos(robotPos, level.agents[idx].target);
          robot.className = `robot ${idx === 0 ? "a" : "b"}${parked ? " at-target" : ""}`;
          robot.innerHTML = `
            <svg class="robot-icon" viewBox="0 0 120 84" aria-hidden="true" focusable="false">
              <rect class="robot-fill" x="17" y="25" width="27" height="25" rx="3" />
              <rect class="robot-fill" x="47" y="15" width="29" height="35" rx="3" />
              <rect class="robot-fill" x="79" y="30" width="24" height="20" rx="3" />
              <path class="robot-fill" d="M8 50h100a7 7 0 0 1 7 7v9H5v-9a7 7 0 0 1 3-7Z" />
              <path class="robot-fill" d="M103 52h11a5 5 0 0 1 5 5v7h-16V52Z" />
              <circle class="robot-fill" cx="28" cy="70" r="11" />
              <circle class="robot-cut" cx="28" cy="70" r="5" />
              <circle class="robot-fill" cx="90" cy="70" r="11" />
              <circle class="robot-cut" cx="90" cy="70" r="5" />
              <path class="robot-fill" d="M12 50 3 34a5 5 0 0 1 9-5l13 21H12Z" />
            </svg>
            <span class="robot-label">R${idx}</span>
          `;
          robot.title = parked ? `R${idx} has reached T${idx}` : `R${idx}`;
          cell.appendChild(robot);
        }
      });

      els.board.appendChild(cell);
    }
  }
}

function renderPolicyPreview() {
  const policy = currentPolicy();
  const activeRules = policy.rules.filter((rule) => rule.condition !== "__disabled__");
  els.ruleComplexity.textContent = `${activeRules.length} special case${activeRules.length === 1 ? "" : "s"}`;
  const lines = activeRules.map((rule, idx) => {
    const prefix = idx === 0 ? "if" : "elif";
    return `${prefix} ${rule.condition}: ${rule.action}`;
  });
  lines.push(`else: ${policy.default}`);
  els.dslPreview.textContent = lines.join("\n");
}

function renderGuidedPanel() {
  if (!els.guidedContent || !els.guidedStep) return;
  const guidance = LEVEL_GUIDANCE[state.level.id];
  if (!guidance) return;
  const isPractice = state.level.family === "Practice";
  els.guidedStep.textContent = state.showRepair ? "Repair" : "Judge";
  const candidateLines = policyToHumanText(guidance.candidate)
    .map((line) => `<li>${line}</li>`)
    .join("");
  const predictionText = state.prediction
    ? `<p class="choice-note">Guess: ${state.prediction === "success" ? "success" : "failure"}</p>`
    : "";
  const repairButtons = guidance.repairs
    .map(
      (repair, idx) => `
        <button type="button" class="repair-option" data-repair-index="${idx}">
          <span>${repair.label}</span>
          <small>${policyToHumanText(repair.policy).join("；")}</small>
        </button>
      `,
    )
    .join("");

  els.guidedContent.innerHTML = `
    <div class="candidate-rule">
      <div class="guided-kicker">${isPractice ? "Suggested rule" : "Candidate rule"}</div>
      <ol>${candidateLines}</ol>
    </div>
    <div class="guided-actions">
      <button type="button" data-predict="success">Success</button>
      <button type="button" data-predict="failure">Failure</button>
      <button type="button" data-apply-candidate>Use rule</button>
    </div>
    ${predictionText}
    ${
      state.showRepair && guidance.repairs.length
        ? `<div class="repair-list"><div class="guided-kicker">Repair</div>${repairButtons}</div>`
        : ""
    }
  `;

  els.guidedContent.querySelectorAll("[data-predict]").forEach((button) => {
    button.addEventListener("click", () => {
      state.prediction = button.dataset.predict;
      state.policyLog.push({
        type: "Judgment",
        message: state.prediction === "success" ? "Predicted success" : "Predicted failure",
        level: state.level.id,
        policy: currentPolicy(),
        time: new Date().toISOString(),
      });
      render();
    });
  });

  const applyCandidate = els.guidedContent.querySelector("[data-apply-candidate]");
  if (applyCandidate) {
    applyCandidate.addEventListener("click", () => {
      state.showRepair = false;
      setRuleDraft(guidance.candidate);
      state.policyLog.push({
        type: "Apply",
        message: "Used candidate rule",
        level: state.level.id,
        policy: currentPolicy(),
        time: new Date().toISOString(),
      });
      renderCoach(isPractice ? "Click Run." : "Try this rule.");
      render();
    });
  }

  els.guidedContent.querySelectorAll("[data-repair-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const repair = guidance.repairs[Number(button.dataset.repairIndex)];
      setRuleDraft(repair.policy);
      state.policyLog.push({
        type: "Repair",
        message: repair.label,
        level: state.level.id,
        policy: currentPolicy(),
        time: new Date().toISOString(),
      });
      state.showRepair = false;
      renderCoach("Repair applied. Click Run.");
      render();
    });
  });
}

function renderCoach(message = null) {
  const coach = document.querySelector("#coachText");
  if (!coach) return;
  if (message) {
    state.coachMessage = message;
    coach.textContent = message;
    return;
  }
  if (state.coachMessage) {
    coach.textContent = state.coachMessage;
    return;
  }
  const rules = currentPolicy().rules.length;
  if (state.level.family === "Practice") {
    coach.textContent = "Set a default action, then Run.";
  } else if (rules === 0) {
    coach.textContent = "Start simple. Add cases if needed.";
  } else {
    coach.textContent = "If stuck, add a local case.";
  }
}

function renderInspector() {
  const policy = currentPolicy();
  els.robotInspector.innerHTML = "";
  state.positions.forEach((pos, idx) => {
    const choice = explainChoice(policy, idx, state.positions);
    const agent = state.level.agents[idx];
    const card = document.createElement("div");
    card.className = "robot-card";
    const robotClass = idx === 0 ? "a" : "b";
    const conditionText = choice.condition
      ? `Because "${CONDITION_LABELS[choice.condition]}" applies`
      : choice.reason;
    card.innerHTML = `
      <div class="robot-card-header">
        <span class="robot-chip ${robotClass}">R${idx}</span>
        <span>Position (${pos[0]}, ${pos[1]}) → Target (${agent.target[0]}, ${agent.target[1]})</span>
      </div>
      <p>${conditionText}, so it will <b>${ACTION_LABELS[choice.action]}</b>.</p>
    `;
    els.robotInspector.appendChild(card);
  });
}

function renderEvents() {
  els.eventLog.innerHTML = "";
  state.policyLog.slice(-12).forEach((entry) => {
    const li = document.createElement("li");
    const statusClass = entry.success ? "success" : entry.failure ? "failure" : "warning";
    li.innerHTML = `<strong>${entry.type}</strong> <span class="${statusClass}">${entry.message}</span>`;
    els.eventLog.appendChild(li);
  });
  els.runCount.textContent = `${state.runCount} run${state.runCount === 1 ? "" : "s"}`;
}

function renderStatus(text, type = "neutral") {
  els.trialStatus.textContent = text;
  els.trialStatus.className = "status-pill";
  if (type === "success") els.trialStatus.style.color = "var(--good)";
  else if (type === "failure") els.trialStatus.style.color = "var(--bad)";
  else els.trialStatus.style.color = "var(--accent)";
}

function render() {
  renderBoard();
  renderGuidedPanel();
  renderPolicyPreview();
  renderInspector();
  renderEvents();
  renderCoach();
  els.stepCounter.textContent = `t = ${state.step}`;
}

function buildSelect(options, className, selected, config = {}) {
  const select = document.createElement("select");
  select.className = className;
  if (options.some((option) => option.length >= 3)) {
    const groups = new Map();
    options.forEach(([value, label, group]) => {
      if (!groups.has(group)) {
        const optgroup = document.createElement("optgroup");
        optgroup.label = group;
        groups.set(group, optgroup);
        select.appendChild(optgroup);
      }
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      if (config.disablePlaceholder && value === "__unset__") option.disabled = true;
      groups.get(group).appendChild(option);
    });
  } else {
    options.forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      if (config.disablePlaceholder && value === "__unset__") option.disabled = true;
      select.appendChild(option);
    });
  }
  select.value = selected;
  select.addEventListener("change", () => {
    syncRuleDraft();
    renderPolicyPreview();
    renderInspector();
    logPolicyEdit();
  });
  return select;
}

function buildRuleEditor() {
  els.ruleRows.innerHTML = "";

  els.defaultActionSlot.innerHTML = "";
  const defaultSelect = buildSelect(DEFAULT_ACTIONS, "action-select", state.ruleDraft.default, {
    disablePlaceholder: true,
  });
  defaultSelect.id = "defaultActionSelect";
  els.defaultActionSlot.appendChild(defaultSelect);

  if (state.ruleDraft.rules.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-rules";
    empty.textContent = "No special cases yet. Robots will use the default action.";
    els.ruleRows.appendChild(empty);
  }

  state.ruleDraft.rules.forEach(({ condition, action }, idx) => {
    const row = document.createElement("div");
    row.className = "rule-row";
    const prefixEl = document.createElement("div");
    prefixEl.className = "prefix";
    prefixEl.textContent = `Special case ${idx + 1}`;
    const pair = document.createElement("div");
    pair.className = "rule-pair";

    const ifLabel = document.createElement("div");
    ifLabel.className = "if-label";
    ifLabel.textContent = "If";
    pair.appendChild(ifLabel);
    pair.appendChild(buildSelect(CONDITIONS, "condition-select", condition));
    const then = document.createElement("div");
    then.className = "then-label";
    then.textContent = "then";
    pair.appendChild(then);
    pair.appendChild(buildSelect(ACTIONS, "action-select", action));

    const remove = document.createElement("button");
    remove.className = "remove-rule";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      syncRuleDraft();
      state.ruleDraft.rules.splice(idx, 1);
      buildRuleEditor();
      render();
      logPolicyEdit();
    });

    row.appendChild(prefixEl);
    row.appendChild(pair);
    row.appendChild(remove);
    els.ruleRows.appendChild(row);
  });

  els.addRuleBtn.disabled = state.ruleDraft.rules.length >= 3;
  els.addRuleBtn.textContent = state.ruleDraft.rules.length >= 3 ? "Limit reached" : "+ Add case";
}

function populateLevels() {
  LEVELS.forEach((level) => {
    const option = document.createElement("option");
    option.value = level.id;
    option.textContent = level.label;
    els.levelSelect.appendChild(option);
  });
}

function resetLevel(clearLog = false) {
  stopRun();
  state.level = LEVELS.find((level) => level.id === els.levelSelect.value) || LEVELS[0];
  if (clearLog) {
    state.ruleDraft = defaultDraftForLevel(state.level);
    buildRuleEditor();
  }
  state.coachMessage = null;
  state.positions = state.level.agents.map((agent) => [...agent.start]);
  state.step = 0;
  state.trialLog = [
    {
      t: 0,
      positions: state.positions.map((p) => [...p]),
      policy: currentPolicy(),
      success: false,
      failure: null,
    },
  ];
  if (clearLog) {
    state.policyLog = [];
    state.runCount = 0;
  }
  renderStatus("Ready");
  render();
}

function defaultDraftForLevel(level) {
  const drafts = {
    control_opposite_edges_6: {
      rules: [{ condition: "target_left", action: "left" }],
      default: "__unset__",
    },
  };
  return drafts[level.id] || { rules: [], default: "__unset__" };
}

function logPolicyEdit() {
  state.coachMessage = null;
  state.policyLog.push({
    type: "Edit",
    message: "Rule changed",
    level: state.level.id,
    policy: currentPolicy(),
    time: new Date().toISOString(),
  });
  renderEvents();
}

function recordRunResult(result) {
  const message = result.success
    ? `Success: ${state.step} steps`
    : result.failure
      ? `Failure: ${result.failure}`
      : `Paused: ${state.step} steps`;
  state.policyLog.push({
    type: "Run",
    message,
    success: result.success,
    failure: result.failure,
    level: state.level.id,
    policy: currentPolicy(),
    steps: state.step,
    trajectory: state.trialLog,
    time: new Date().toISOString(),
  });
  if (result.failure === "deadlock") {
    renderCoach("Stuck. Add a case.");
  } else if (result.failure === "timeout") {
    renderCoach("Too long. Revise the rule.");
  } else if (result.success) {
    renderCoach("Success.");
  }
}

function runOneStep() {
  const result = simulateStep();
  if (result.success) {
    renderStatus("Success", "success");
    stopRun();
    recordRunResult(result);
    render();
    return result;
  }
  if (result.failure) {
    renderStatus(result.failure === "deadlock" ? "Deadlock" : "Timeout", "failure");
    stopRun();
    recordRunResult(result);
    render();
    return result;
  }
  renderStatus("Running");
  return result;
}

function startRun() {
  if (state.running) return;
  syncRuleDraft();
  if (!policyReady(state.ruleDraft)) {
    renderStatus("Choose action", "failure");
    renderCoach("Choose a default action first.");
    return;
  }
  resetLevel(false);
  state.runCount += 1;
  state.running = true;
  renderStatus("Running");
  state.timer = window.setInterval(runOneStep, 420);
}

function stopRun() {
  if (state.timer) window.clearInterval(state.timer);
  state.timer = null;
  state.running = false;
}

function manualStep() {
  if (state.step === 0) {
    state.runCount += 1;
    state.trialLog = [
      {
        t: 0,
        positions: state.positions.map((p) => [...p]),
        policy: currentPolicy(),
        success: false,
        failure: null,
      },
    ];
  }
  runOneStep();
}

function exportLog() {
  const payload = {
    exportedAt: new Date().toISOString(),
    currentLevel: state.level.id,
    currentPolicy: currentPolicy(),
    runCount: state.runCount,
    policyLog: state.policyLog,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `shared-policy-log-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function init() {
  populateLevels();
  buildRuleEditor();
  resetLevel(true);

  els.levelSelect.addEventListener("change", () => resetLevel(true));
  els.resetBtn.addEventListener("click", () => resetLevel(false));
  els.addRuleBtn.addEventListener("click", () => {
    syncRuleDraft();
    if (state.ruleDraft.rules.length < 3) {
      state.ruleDraft.rules.push({ condition: "__disabled__", action: "wait" });
    }
    buildRuleEditor();
    render();
    logPolicyEdit();
  });
  els.runBtn.addEventListener("click", startRun);
  els.exportBtn.addEventListener("click", exportLog);
}

init();
window.setTimeout(() => resetLevel(true), 0);
