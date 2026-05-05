import { r as reactExports, j as jsxRuntimeExports, b as ue } from "./index-vZoxZKiR.js";
import { j as useCompleteGame, c as useGameStats, L as Layout } from "./Layout-B5m4z1RK.js";
import { B as Button } from "./paw-print-C6TxORVc.js";
import { T as Trophy } from "./trophy-0lNRwMCI.js";
const CARD_EMOJIS = ["🐾", "🐉", "🦄", "🐺", "🐹", "🐻", "🦊", "🐈"];
function buildDeck() {
  return [...CARD_EMOJIS, ...CARD_EMOJIS].sort(() => Math.random() - 0.5).map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
}
function MemoryMatch({ onWin }) {
  const [cards, setCards] = reactExports.useState(buildDeck);
  const [selected, setSelected] = reactExports.useState([]);
  const [moves, setMoves] = reactExports.useState(0);
  const [locked, setLocked] = reactExports.useState(false);
  const matchedCount = cards.filter((c) => c.matched).length;
  function handleFlip(id) {
    if (locked || selected.includes(id) || cards[id].matched || cards[id].flipped)
      return;
    const next = [...selected, id];
    setCards(
      (prev) => prev.map((c) => c.id === id ? { ...c, flipped: true } : c)
    );
    if (next.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].emoji === cards[b].emoji) {
        setCards(
          (prev) => prev.map(
            (c) => c.id === a || c.id === b ? { ...c, matched: true } : c
          )
        );
        setSelected([]);
        setLocked(false);
        if (matchedCount + 2 === cards.length)
          onWin(Math.max(100 - moves * 5, 10));
      } else {
        setTimeout(() => {
          setCards(
            (prev) => prev.map(
              (c) => c.id === a || c.id === b ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
          setLocked(false);
        }, 900);
      }
    } else {
      setSelected(next);
    }
  }
  function reset() {
    setCards(buildDeck());
    setSelected([]);
    setMoves(0);
    setLocked(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm", children: [
        "🏆 Moves: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: moves })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          variant: "outline",
          className: "rounded-full border-2 font-bold",
          onClick: reset,
          "data-ocid": "games.memory.reset_button",
          children: "New Game"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: cards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => handleFlip(card.id),
        className: `aspect-square rounded-2xl border-4 text-2xl font-bold transition-smooth hover:scale-105 ${card.flipped || card.matched ? "bg-primary/20 border-primary" : "border-primary/30"} ${card.matched ? "opacity-60" : ""}`,
        style: !card.flipped && !card.matched ? { background: "oklch(0.5 0.27 240)", color: "white" } : {},
        "data-ocid": `games.memory.card.${card.id + 1}`,
        children: card.flipped || card.matched ? card.emoji : "❓"
      },
      card.id
    )) })
  ] });
}
function PetClicker({ onWin }) {
  const [clicks, setClicks] = reactExports.useState(0);
  const [started, setStarted] = reactExports.useState(false);
  const [timeLeft, setTimeLeft] = reactExports.useState(15);
  const [done, setDone] = reactExports.useState(false);
  const start = reactExports.useCallback(() => {
    setClicks(0);
    setTimeLeft(15);
    setDone(false);
    setStarted(true);
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          setDone(true);
          return 0;
        }
        return t - 1;
      });
    }, 1e3);
  }, []);
  function handleClick() {
    if (!started || done) return;
    setClicks((c) => c + 1);
  }
  if (done) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-5xl", children: "🎉" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-2xl", children: [
        "Score: ",
        clicks,
        " clicks!"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "bubble-button",
          style: {
            background: "oklch(var(--primary))",
            color: "white",
            borderColor: "oklch(0.4 0.3 240)"
          },
          onClick: () => onWin(clicks),
          "data-ocid": "games.clicker.submit_button",
          children: "Claim Reward 🌟"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "rounded-full border-2",
          onClick: start,
          "data-ocid": "games.clicker.retry_button",
          children: "Play Again"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-4", children: !started ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      className: "bubble-button text-lg px-8 py-4",
      style: {
        background: "oklch(var(--secondary))",
        color: "white",
        borderColor: "oklch(0.45 0.34 334)"
      },
      onClick: start,
      "data-ocid": "games.clicker.start_button",
      children: "Start Clicking! 🐾"
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-5xl", children: clicks }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "clicks" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "w-32 h-32 rounded-full flex items-center justify-center text-6xl cursor-pointer shadow-2xl border-4 border-secondary transition-smooth hover:scale-110 active:scale-95",
        style: { background: "oklch(0.55 0.33 334)" },
        onClick: handleClick,
        "data-ocid": "games.clicker.pet_button",
        "aria-label": "Click the pet!",
        children: "🐾"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-xl", children: [
      "⏳ ",
      timeLeft,
      "s"
    ] })
  ] }) });
}
function NumberGuess({ onWin }) {
  const [secret] = reactExports.useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = reactExports.useState("");
  const [attempts, setAttempts] = reactExports.useState(0);
  const [hint, setHint] = reactExports.useState("");
  const [won, setWon] = reactExports.useState(false);
  function handleGuess() {
    const n = Number.parseInt(guess);
    if (Number.isNaN(n)) {
      setHint("❌ Not a valid number!");
      return;
    }
    setAttempts((a) => a + 1);
    if (n === secret) {
      setWon(true);
      setHint(`🎉 Correct! You got it in ${attempts + 1} tries!`);
    } else if (n < secret) {
      setHint("🔼 Too low! Try higher.");
    } else {
      setHint("🔽 Too high! Try lower.");
    }
    setGuess("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm", children: [
      "Guess a number between ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "1" }),
      " and ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "100" })
    ] }),
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/50 rounded-2xl p-3 font-display font-bold text-center border-2 border-border", children: hint }),
    !won ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "guess-input",
          className: "font-display font-bold text-sm",
          children: "Your Guess"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "guess-input",
            type: "number",
            min: 1,
            max: 100,
            value: guess,
            onChange: (e) => setGuess(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleGuess(),
            placeholder: "Enter guess...",
            className: "flex-1 rounded-2xl border-2 border-input bg-background px-4 py-2 font-display font-bold text-center",
            "data-ocid": "games.guess.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            className: "bubble-button",
            style: {
              background: "oklch(var(--primary))",
              color: "white",
              borderColor: "oklch(0.4 0.3 240)"
            },
            onClick: handleGuess,
            "data-ocid": "games.guess.submit_button",
            children: "Guess!"
          }
        )
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        className: "bubble-button w-full",
        style: {
          background: "oklch(var(--accent))",
          color: "white",
          borderColor: "oklch(0.55 0.25 131)"
        },
        onClick: () => onWin(Math.max(100 - attempts * 10, 10)),
        "data-ocid": "games.guess.claim_button",
        children: "Claim Reward 🌟"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "Attempts: ",
      attempts
    ] })
  ] });
}
const GAMES = [
  {
    id: "memory-match",
    name: "Memory Match",
    emoji: "🧠",
    desc: "Flip cards and find pairs! Train your memory.",
    bg: "oklch(0.5 0.27 240)",
    Component: MemoryMatch
  },
  {
    id: "pet-clicker",
    name: "Pet Clicker",
    emoji: "🐾",
    desc: "Click as fast as you can in 15 seconds!",
    bg: "oklch(0.55 0.33 334)",
    Component: PetClicker
  },
  {
    id: "number-guess",
    name: "Number Guess",
    emoji: "🎢",
    desc: "Guess the secret number 1-100!",
    bg: "oklch(0.52 0.24 145)",
    Component: NumberGuess
  }
];
function GamesPage() {
  const completeGame = useCompleteGame();
  const { data: gameStats } = useGameStats();
  const [activeGame, setActiveGame] = reactExports.useState(null);
  async function handleWin(gameId, score) {
    try {
      const result = await completeGame.mutateAsync({
        gameId,
        score: BigInt(score)
      });
      ue.success(
        `🎉 You earned ${Number(result.neopointsEarned).toLocaleString()} NeoPoints!`
      );
    } catch {
      ue.error("Could not save game result.");
    }
  }
  const game = GAMES.find((g) => g.id === activeGame);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "games.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
      activeGame && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "rounded-full border-2 font-bold",
          onClick: () => setActiveGame(null),
          "data-ocid": "games.back_button",
          children: "← Back"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-3xl flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🎮" }),
        activeGame ? game == null ? void 0 : game.name : "Mini-Games"
      ] })
    ] }),
    !activeGame ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6", children: GAMES.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "bubble-card border-4 hover:shadow-2xl transition-smooth hover:-translate-y-2 cursor-pointer w-full text-left",
        style: { borderColor: `${g.bg}` },
        "data-ocid": `games.game_card.${i + 1}`,
        onClick: () => setActiveGame(g.id),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full aspect-video rounded-2xl flex items-center justify-center text-6xl mb-4",
              style: { background: g.bg },
              children: g.emoji
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-lg", children: g.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: g.desc }),
          gameStats && (() => {
            const stat = gameStats.find((s) => s.gameId === g.id);
            return stat ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Trophy,
                {
                  className: "w-3.5 h-3.5",
                  style: { color: "oklch(0.75 0.22 70)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-display font-bold text-muted-foreground", children: [
                "Played ",
                Number(stat.timesPlayed),
                "x"
              ] })
            ] }) : null;
          })(),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "bubble-button w-full mt-4",
              style: {
                background: g.bg,
                color: "white",
                borderColor: "rgba(0,0,0,0.2)"
              },
              onClick: () => setActiveGame(g.id),
              "data-ocid": `games.play_button.${i + 1}`,
              children: "Play Now!"
            }
          )
        ]
      },
      g.id
    )) }) : game ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-lg mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bubble-card border-4",
        style: { borderColor: `${game.bg}` },
        "data-ocid": "games.active_game_panel",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(game.Component, { onWin: (score) => handleWin(game.id, score) })
      }
    ) }) : null
  ] }) });
}
export {
  GamesPage as default
};
