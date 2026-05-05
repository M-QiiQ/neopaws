import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { useCompleteGame, useGameStats } from "@/hooks/useBackend";
import { Trophy } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

// ─── Memory Match ──────────────────────────────────────────────────────────────
const CARD_EMOJIS = ["🐾", "🐉", "🦄", "🐺", "🐹", "🐻", "🦊", "🐈"];

function buildDeck() {
  return [...CARD_EMOJIS, ...CARD_EMOJIS]
    .sort(() => Math.random() - 0.5)
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
}

function MemoryMatch({ onWin }: { onWin: (score: number) => void }) {
  const [cards, setCards] = useState(buildDeck);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const matchedCount = cards.filter((c) => c.matched).length;

  function handleFlip(id: number) {
    if (
      locked ||
      selected.includes(id) ||
      cards[id].matched ||
      cards[id].flipped
    )
      return;
    const next = [...selected, id];
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, flipped: true } : c)),
    );
    if (next.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].emoji === cards[b].emoji) {
        setCards((prev) =>
          prev.map((c) =>
            c.id === a || c.id === b ? { ...c, matched: true } : c,
          ),
        );
        setSelected([]);
        setLocked(false);
        if (matchedCount + 2 === cards.length)
          onWin(Math.max(100 - moves * 5, 10));
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === a || c.id === b ? { ...c, flipped: false } : c,
            ),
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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-display font-bold text-sm">
          🏆 Moves: <strong>{moves}</strong>
        </p>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full border-2 font-bold"
          onClick={reset}
          data-ocid="games.memory.reset_button"
        >
          New Game
        </Button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleFlip(card.id)}
            className={`aspect-square rounded-2xl border-4 text-2xl font-bold transition-smooth hover:scale-105 ${
              card.flipped || card.matched
                ? "bg-primary/20 border-primary"
                : "border-primary/30"
            } ${card.matched ? "opacity-60" : ""}`}
            style={
              !card.flipped && !card.matched
                ? { background: "oklch(0.5 0.27 240)", color: "white" }
                : {}
            }
            data-ocid={`games.memory.card.${card.id + 1}`}
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Pet Clicker ───────────────────────────────────────────────────────────────
function PetClicker({ onWin }: { onWin: (score: number) => void }) {
  const [clicks, setClicks] = useState(0);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [done, setDone] = useState(false);

  const start = useCallback(() => {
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
    }, 1000);
  }, []);

  function handleClick() {
    if (!started || done) return;
    setClicks((c) => c + 1);
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        <p className="text-5xl">🎉</p>
        <p className="font-display font-black text-2xl">
          Score: {clicks} clicks!
        </p>
        <Button
          className="bubble-button"
          style={{
            background: "oklch(var(--primary))",
            color: "white",
            borderColor: "oklch(0.4 0.3 240)",
          }}
          onClick={() => onWin(clicks)}
          data-ocid="games.clicker.submit_button"
        >
          Claim Reward 🌟
        </Button>
        <Button
          variant="outline"
          className="rounded-full border-2"
          onClick={start}
          data-ocid="games.clicker.retry_button"
        >
          Play Again
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {!started ? (
        <Button
          className="bubble-button text-lg px-8 py-4"
          style={{
            background: "oklch(var(--secondary))",
            color: "white",
            borderColor: "oklch(0.45 0.34 334)",
          }}
          onClick={start}
          data-ocid="games.clicker.start_button"
        >
          Start Clicking! 🐾
        </Button>
      ) : (
        <>
          <div className="text-center">
            <p className="font-display font-black text-5xl">{clicks}</p>
            <p className="text-muted-foreground">clicks</p>
          </div>
          <button
            type="button"
            className="w-32 h-32 rounded-full flex items-center justify-center text-6xl cursor-pointer shadow-2xl border-4 border-secondary transition-smooth hover:scale-110 active:scale-95"
            style={{ background: "oklch(0.55 0.33 334)" }}
            onClick={handleClick}
            data-ocid="games.clicker.pet_button"
            aria-label="Click the pet!"
          >
            🐾
          </button>
          <p className="font-display font-black text-xl">⏳ {timeLeft}s</p>
        </>
      )}
    </div>
  );
}

// ─── Number Guess ──────────────────────────────────────────────────────────────
function NumberGuess({ onWin }: { onWin: (score: number) => void }) {
  const [secret] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [hint, setHint] = useState("");
  const [won, setWon] = useState(false);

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

  return (
    <div className="space-y-4">
      <p className="font-display font-bold text-sm">
        Guess a number between <strong>1</strong> and <strong>100</strong>
      </p>
      {hint && (
        <div className="bg-muted/50 rounded-2xl p-3 font-display font-bold text-center border-2 border-border">
          {hint}
        </div>
      )}
      {!won ? (
        <div className="flex flex-col gap-2">
          <label
            htmlFor="guess-input"
            className="font-display font-bold text-sm"
          >
            Your Guess
          </label>
          <div className="flex gap-2">
            <input
              id="guess-input"
              type="number"
              min={1}
              max={100}
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGuess()}
              placeholder="Enter guess..."
              className="flex-1 rounded-2xl border-2 border-input bg-background px-4 py-2 font-display font-bold text-center"
              data-ocid="games.guess.input"
            />
            <Button
              type="button"
              className="bubble-button"
              style={{
                background: "oklch(var(--primary))",
                color: "white",
                borderColor: "oklch(0.4 0.3 240)",
              }}
              onClick={handleGuess}
              data-ocid="games.guess.submit_button"
            >
              Guess!
            </Button>
          </div>
        </div>
      ) : (
        <Button
          className="bubble-button w-full"
          style={{
            background: "oklch(var(--accent))",
            color: "white",
            borderColor: "oklch(0.55 0.25 131)",
          }}
          onClick={() => onWin(Math.max(100 - attempts * 10, 10))}
          data-ocid="games.guess.claim_button"
        >
          Claim Reward 🌟
        </Button>
      )}
      <p className="text-xs text-muted-foreground">Attempts: {attempts}</p>
    </div>
  );
}

// ─── Games Page ────────────────────────────────────────────────────────────────
const GAMES = [
  {
    id: "memory-match",
    name: "Memory Match",
    emoji: "🧠",
    desc: "Flip cards and find pairs! Train your memory.",
    bg: "oklch(0.5 0.27 240)",
    Component: MemoryMatch,
  },
  {
    id: "pet-clicker",
    name: "Pet Clicker",
    emoji: "🐾",
    desc: "Click as fast as you can in 15 seconds!",
    bg: "oklch(0.55 0.33 334)",
    Component: PetClicker,
  },
  {
    id: "number-guess",
    name: "Number Guess",
    emoji: "🎢",
    desc: "Guess the secret number 1-100!",
    bg: "oklch(0.52 0.24 145)",
    Component: NumberGuess,
  },
];

export default function GamesPage() {
  const completeGame = useCompleteGame();
  const { data: gameStats } = useGameStats();
  const [activeGame, setActiveGame] = useState<string | null>(null);

  async function handleWin(gameId: string, score: number) {
    try {
      const result = await completeGame.mutateAsync({
        gameId,
        score: BigInt(score),
      });
      toast.success(
        `🎉 You earned ${Number(result.neopointsEarned).toLocaleString()} NeoPoints!`,
      );
    } catch {
      toast.error("Could not save game result.");
    }
  }

  const game = GAMES.find((g) => g.id === activeGame);

  return (
    <Layout>
      <div data-ocid="games.page">
        <div className="flex items-center gap-3 mb-6">
          {activeGame && (
            <Button
              variant="outline"
              className="rounded-full border-2 font-bold"
              onClick={() => setActiveGame(null)}
              data-ocid="games.back_button"
            >
              ← Back
            </Button>
          )}
          <h1 className="font-display font-black text-3xl flex items-center gap-2">
            <span>🎮</span>
            {activeGame ? game?.name : "Mini-Games"}
          </h1>
        </div>

        {!activeGame ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {GAMES.map((g, i) => (
              <button
                key={g.id}
                type="button"
                className="bubble-card border-4 hover:shadow-2xl transition-smooth hover:-translate-y-2 cursor-pointer w-full text-left"
                style={{ borderColor: `${g.bg}` }}
                data-ocid={`games.game_card.${i + 1}`}
                onClick={() => setActiveGame(g.id)}
              >
                <div
                  className="w-full aspect-video rounded-2xl flex items-center justify-center text-6xl mb-4"
                  style={{ background: g.bg }}
                >
                  {g.emoji}
                </div>
                <h2 className="font-display font-black text-lg">{g.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{g.desc}</p>
                {gameStats &&
                  (() => {
                    const stat = gameStats.find((s) => s.gameId === g.id);
                    return stat ? (
                      <div className="flex items-center gap-1 mt-3">
                        <Trophy
                          className="w-3.5 h-3.5"
                          style={{ color: "oklch(0.75 0.22 70)" }}
                        />
                        <span className="text-xs font-display font-bold text-muted-foreground">
                          Played {Number(stat.timesPlayed)}x
                        </span>
                      </div>
                    ) : null;
                  })()}
                <Button
                  type="button"
                  className="bubble-button w-full mt-4"
                  style={{
                    background: g.bg,
                    color: "white",
                    borderColor: "rgba(0,0,0,0.2)",
                  }}
                  onClick={() => setActiveGame(g.id)}
                  data-ocid={`games.play_button.${i + 1}`}
                >
                  Play Now!
                </Button>
              </button>
            ))}
          </div>
        ) : game ? (
          <div className="max-w-lg mx-auto">
            <div
              className="bubble-card border-4"
              style={{ borderColor: `${game.bg}` }}
              data-ocid="games.active_game_panel"
            >
              <game.Component onWin={(score) => handleWin(game.id, score)} />
            </div>
          </div>
        ) : null}
      </div>
    </Layout>
  );
}
