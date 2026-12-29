import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMessages } from '../i18n/messages'

interface Props {
  players: string[]
  onSave: (players: string[]) => void
}

export function PlayerNames({ players, onSave }: Props) {
  const t = useMessages()
  const [names, setNames] = useState(players)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSave(names.map((name, i) => name.trim() || players[i]))
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 rounded-xl bg-surface p-3">
      {names.map((name, i) => (
        <input
          key={i}
          value={name}
          aria-label={t.playerName(i + 1)}
          onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
          className="rounded-lg bg-raised px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-600"
        />
      ))}
      <button type="submit" className="rounded-lg bg-emerald-600 py-2 font-semibold text-white">
        {t.done}
      </button>
    </form>
  )
}
