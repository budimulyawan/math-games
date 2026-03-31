import "./styles.css";

const chapters = [
  {
    key: "addition",
    title: "Addition Valley",
    badge: "Sun Basket Badge",
    intro:
      "Guide Mei smiles: The harvest caravan needs your help combining food baskets before sunset.",
    quests: [
      {
        prompt:
          "Mei collected 8 mangoes, and Ranger Toma brought 7 more. How many mangoes are ready for the caravan?",
        answer: 15,
        hintVisual: "Picture one basket with 8 mangoes and another with 7 mangoes.",
        hintStep: "Start at 8, then count 7 more: 9, 10, 11, 12, 13, 14, 15.",
      },
      {
        prompt:
          "At the next stop, you add 9 apples to 6 apples already on the wagon. How many apples now?",
        answer: 15,
        hintVisual: "Combine two groups: 9 apples and 6 apples.",
        hintStep: "Use making ten: 9 + 1 = 10, then add the remaining 5 to get 15.",
      },
      {
        prompt:
          "The final crate has 12 oranges, and Mei adds 5 oranges. What is the total number of oranges?",
        answer: 17,
        hintVisual: "Imagine 12 oranges in the crate and 5 dropped in.",
        hintStep: "Count forward from 12 by 5: 13, 14, 15, 16, 17.",
      },
    ],
  },
  {
    key: "subtraction",
    title: "Subtraction Forest",
    badge: "Moon Lantern Badge",
    intro:
      "Guide Mei whispers: Keep the team supplied. Count what remains after each path challenge.",
    quests: [
      {
        prompt:
          "The team starts with 18 lanterns. They use 7 in the dark cave. How many lanterns are left?",
        answer: 11,
        hintVisual: "See 18 lanterns, then remove 7 lanterns.",
        hintStep: "Count backward 7 from 18: 17, 16, 15, 14, 13, 12, 11.",
      },
      {
        prompt:
          "You have 16 rope bundles and give 9 to scouts on another trail. How many bundles remain?",
        answer: 7,
        hintVisual: "Start with 16 bundles and cross out 9 bundles.",
        hintStep: "Think 16 - 10 = 6, then add 1 back = 7.",
      },
      {
        prompt:
          "The map chest held 20 maps. 8 were handed to students. How many maps stay in the chest?",
        answer: 12,
        hintVisual: "Take 8 away from a group of 20 maps.",
        hintStep: "20 - 8 = 12 by counting backward or using 20 - 10 + 2.",
      },
    ],
  },
  {
    key: "multiplication",
    title: "Multiplication Mountain",
    badge: "Peak Teamwork Badge",
    intro:
      "Guide Mei points to the summit: Build equal supply packs for all ranger teams.",
    quests: [
      {
        prompt:
          "There are 4 packs, and each pack has 6 energy gems. How many energy gems are there in total?",
        answer: 24,
        hintVisual: "Draw 4 circles with 6 gems in each circle.",
        hintStep: "Add 6 four times: 6 + 6 + 6 + 6 = 24.",
      },
      {
        prompt:
          "You prepare 5 shield kits. Each kit includes 3 shield tokens. How many tokens in all kits?",
        answer: 15,
        hintVisual: "Think 5 equal groups of 3 tokens.",
        hintStep: "3 + 3 + 3 + 3 + 3 = 15.",
      },
      {
        prompt:
          "At base camp, 7 tables each hold 2 badges. How many badges are on all tables?",
        answer: 14,
        hintVisual: "Build 7 pairs of badges.",
        hintStep: "Multiply 7 x 2 or add 2 seven times to get 14.",
      },
    ],
  },
  {
    key: "division",
    title: "Division Harbor",
    badge: "Harbor Captain Badge",
    intro:
      "Guide Mei calls from the dock: Share supplies fairly so every boat can sail.",
    quests: [
      {
        prompt:
          "You have 24 crystal coins to share equally into 6 boats. How many coins go in each boat?",
        answer: 4,
        hintVisual: "Deal coins one by one into 6 equal groups.",
        hintStep: "Ask: 6 x ? = 24. The missing number is 4.",
      },
      {
        prompt:
          "There are 18 water bottles for 3 teams. If shared equally, how many bottles does each team get?",
        answer: 6,
        hintVisual: "Split 18 bottles into 3 equal stacks.",
        hintStep: "Ask: 3 x ? = 18. The answer is 6.",
      },
      {
        prompt:
          "A crate has 20 trail flags for 5 boats. How many flags should each boat receive?",
        answer: 4,
        hintVisual: "Make 5 groups and distribute 20 flags evenly.",
        hintStep: "20 divided by 5 is 4 because 5 x 4 = 20.",
      },
    ],
  },
];

const state = {
  playerName: "Ranger",
  chapterIndex: 0,
  questIndex: 0,
  score: 0,
  streak: 0,
  hintLevel: 0,
  message: "",
  rankPoints: 120,
  badges: [],
  showLeaderboard: false,
};

const app = document.querySelector("#app");

function rankFromPoints(points) {
  if (points >= 2100) return "Mythic";
  if (points >= 1500) return "Legend";
  if (points >= 1000) return "Epic";
  if (points >= 600) return "Grandmaster";
  if (points >= 300) return "Master";
  return "Warrior";
}

function nextTierTarget(points) {
  const thresholds = [300, 600, 1000, 1500, 2100];
  for (const t of thresholds) {
    if (points < t) return t;
  }
  return null;
}

function chapter() {
  return chapters[state.chapterIndex];
}

function quest() {
  return chapter().quests[state.questIndex];
}

function useHint() {
  state.hintLevel = Math.min(2, state.hintLevel + 1);
  const current = quest();
  state.message = state.hintLevel === 1 ? current.hintVisual : current.hintStep;
  render();
}

function completeQuest() {
  if (state.questIndex < chapter().quests.length - 1) {
    state.questIndex += 1;
    state.hintLevel = 0;
    return;
  }

  const earnedBadge = chapter().badge;
  if (!state.badges.includes(earnedBadge)) {
    state.badges.push(earnedBadge);
  }

  state.chapterIndex = (state.chapterIndex + 1) % chapters.length;
  state.questIndex = 0;
  state.hintLevel = 0;
  state.message = `Chapter complete! You earned the ${earnedBadge}.`;
}

function submitAnswer(event) {
  event.preventDefault();
  const input = document.querySelector("#answer-input");
  const value = Number(input.value);
  const current = quest();

  if (value === current.answer) {
    state.score += 10;
    state.streak += 1;
    state.rankPoints += 4;
    state.message = "Excellent! Mei nods proudly and the quest continues.";
    completeQuest();
  } else {
    state.streak = 0;
    state.rankPoints = Math.max(0, state.rankPoints - 2);
    state.message = "Good attempt. Let Mei guide you with a hint.";
  }

  input.value = "";
  render();
}

function leaderboardRows() {
  return [
    { name: state.playerName, points: state.rankPoints },
    { name: "Alya", points: state.rankPoints + 18 },
    { name: "Rafi", points: Math.max(0, state.rankPoints - 12) },
    { name: "Nina", points: Math.max(0, state.rankPoints - 28) },
  ]
    .sort((a, b) => b.points - a.points)
    .map(
      (entry, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${entry.name}</td>
        <td>${rankFromPoints(entry.points)}</td>
        <td>${entry.points}</td>
      </tr>`,
    )
    .join("");
}

function render() {
  const currentChapter = chapter();
  const currentQuest = quest();
  const rank = rankFromPoints(state.rankPoints);
  const nextTarget = nextTierTarget(state.rankPoints);

  app.innerHTML = `
    <main class="shell">
      <section class="panel hero">
        <div class="hero-grid">
          <div>
            <h1>Math Rangers Academy</h1>
            <p>Story missions for solo play, with class competition ranks.</p>
            <div class="chips">
              <span>${currentChapter.title}</span>
              <span>Quest ${state.questIndex + 1}/${currentChapter.quests.length}</span>
              <span>Rank: ${rank}</span>
            </div>
          </div>
          <div class="guide-wrap">
            <div class="guide-card" aria-label="Guide Mei character">
              <div class="guide-halo"></div>
              <div class="guide-face"></div>
              <div class="guide-body"></div>
            </div>
            <p class="guide-name">Guide Mei</p>
          </div>
        </div>
      </section>

      <section class="panel game">
        <h2>Mini Quest Arc</h2>
        <p>${currentChapter.intro}</p>
        <p class="prompt">${currentQuest.prompt}</p>

        <form id="answer-form" class="answer-form">
          <input id="answer-input" type="number" inputmode="numeric" placeholder="Your answer" required />
          <button type="submit">Submit</button>
        </form>

        <div class="actions">
          <button id="hint-btn" class="secondary">Use Hint</button>
          <button id="leaderboard-btn" class="secondary">${state.showLeaderboard ? "Hide" : "Show"} Class Board</button>
        </div>

        <p class="message">${state.message}</p>
      </section>

      <section class="panel stats">
        <h2>Progress</h2>
        <div class="stat-grid">
          <div><strong>Score</strong><span>${state.score}</span></div>
          <div><strong>Streak</strong><span>${state.streak}</span></div>
          <div><strong>Rank Points</strong><span>${state.rankPoints}</span></div>
          <div><strong>Next Tier</strong><span>${nextTarget ? `${nextTarget - state.rankPoints} points` : "Top tier"}</span></div>
        </div>
        <p><strong>Badges:</strong> ${state.badges.length ? state.badges.join(", ") : "No badges yet"}</p>
      </section>

      ${
        state.showLeaderboard
          ? `
      <section class="panel leaderboard">
        <h2>Class Leaderboard (Mock)</h2>
        <table>
          <thead><tr><th>#</th><th>Name</th><th>Tier</th><th>Points</th></tr></thead>
          <tbody>${leaderboardRows()}</tbody>
        </table>
      </section>`
          : ""
      }
    </main>
  `;

  document.querySelector("#answer-form")?.addEventListener("submit", submitAnswer);
  document.querySelector("#hint-btn")?.addEventListener("click", useHint);
  document.querySelector("#leaderboard-btn")?.addEventListener("click", () => {
    state.showLeaderboard = !state.showLeaderboard;
    render();
  });
}

render();
