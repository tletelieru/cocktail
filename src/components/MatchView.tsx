import { useState } from 'react'
import { GAMES, gameStatus, isComplete } from '../lib/scoring'
import type { GameEntry, GameId, Match } from '../lib/scoring'
import { useMessages } from '../i18n/messages'
import { GameForm } from './GameForm'
import { GameGlyph } from './GameSymbol'
import { PlayerNames } from './PlayerNames'
import { ScoreTable } from './ScoreTable'

interface Props {
  match: Match
  onChange: (game: GameId, entry: GameEntry) => void
  onFinish: () => void
  onRename: (players: string[]) => void
  onNew: () => void
}

const DOT = { empty: 'bg-transparent', ok: 'bg-emerald-400', off: 'bg-red-400' }

export function MatchView({ match, onChange, onFinish, onRename, onNew }: Props) {
  const t = useMessages()
  const [active, setActive] = useState<GameId>('trebol')
  const [editing, setEditing] = useState(false)
  const game = GAMES.find((g) => g.id === active)!
  const complete = isComplete(match)
  const started = GAMES.some((g) => gameStatus(g, match.entries[g.id]).state !== 'empty')

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          aria-expanded={editing}
          onClick={() => setEditing(!editing)}
          className="rounded-lg bg-surface py-2 text-sm font-medium text-muted"
        >
          {t.players}
        </button>
        <button
          type="button"
          onClick={() => {
            if (!started || window.confirm(t.newMatchConfirm)) onNew()
          }}
          className="rounded-lg bg-surface py-2 text-sm font-medium text-muted"
        >
          {t.newMatch}
        </button>
      </div>

      {editing && (
        <PlayerNames
          players={match.players}
          onSave={(players) => {
            onRename(players)
            setEditing(false)
          }}
        />
      )}

      <div className="grid grid-cols-6 gap-1.5">
        {GAMES.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActive(g.id)}
            aria-pressed={active === g.id}
            aria-label={`${i + 1}. ${t.games[g.id]}`}
            title={t.games[g.id]}
            className={`relative flex h-12 items-center justify-center rounded-lg text-sm font-medium ${
              active === g.id ? 'bg-emerald-700 text-white' : 'bg-raised'
            }`}
          >
            <GameGlyph id={g.id} />
            <span
              className={`absolute top-1 right-1 size-2 rounded-full ${DOT[gameStatus(g, match.entries[g.id]).state]}`}
            />
          </button>
        ))}
      </div>

      <GameForm
        game={game}
        players={match.players}
        entry={match.entries[active]}
        onChange={(entry) => onChange(active, entry)}
      />

      <ScoreTable match={match} />

      <button
        type="button"
        disabled={!complete}
        onClick={onFinish}
        className="rounded-xl bg-emerald-600 py-3 font-semibold text-white disabled:opacity-40"
      >
        {t.finish}
      </button>
    </div>
  )
}
