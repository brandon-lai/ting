"use client"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { RotateCcw, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLearning } from "./learning-provider"
import { useClock } from "./use-clock"
import { dueIds, schedule, activityDay } from "@/lib/progress"
import { loadWords } from "@/lib/data"
import { levels } from "@/lib/curriculum"
import { SpeakButton, LoadState, Empty } from "./common"
import type { Level, Rating, Word } from "@/lib/types"

function wordLevel(id: string): Level {
  const number = Number(id.slice(5))
  return levels.find((l) => number <= l.cumulative)?.level ?? 9
}

const library = (
  <Link className="text-link" href="/library">
    the library
  </Link>
)

export function Review() {
  const { progress, ready, update } = useLearning()
  const [words, setWords] = useState<Word[]>([])
  const [error, setError] = useState<string | null>(null)
  const [retry, setRetry] = useState(0)
  const [revealed, setRevealed] = useState<string | null>(null)
  const [done, setDone] = useState(0)
  const now = useClock(progress.cards)
  const due = useMemo(() => dueIds(progress, now), [progress, now])
  const levelKey = [...new Set(due.map(wordLevel))].sort().join(",")
  useEffect(() => {
    if (!ready) return
    let active = true
    const selected = levelKey
      ? levelKey.split(",").map((n) => Number(n) as Level)
      : []
    Promise.allSettled(selected.map(loadWords)).then((parts) => {
      if (active) {
        setWords(
          parts.flatMap((part) =>
            part.status === "fulfilled" ? part.value : []
          )
        )
        const failed = parts.flatMap((part, i) =>
          part.status === "rejected" ? [selected[i]] : []
        )
        setError(
          failed.length
            ? `Words for stage ${failed.join(", ")} could not load. You can still review available words. Reconnect and retry the other stages.`
            : null
        )
      }
    })
    return () => {
      active = false
    }
  }, [levelKey, ready, retry])
  const byId = useMemo(() => new Map(words.map((w) => [w.id, w])), [words])
  const id = due.find((id) => byId.has(id))
  const word = id ? byId.get(id) : undefined
  function rate(rating: Rating, time: number) {
    if (!word) return
    if (
      update((p) => ({
        ...p,
        cards: {
          ...p.cards,
          [word.id]: schedule(p.cards[word.id], rating, time),
        },
        activity: {
          ...p.activity,
          [activityDay(time)]: (p.activity[activityDay(time)] ?? 0) + 1,
        },
      }))
    ) {
      setDone((n) => n + 1)
      setRevealed(null)
    }
  }
  return (
    <>
      <div className="page-intro">
        <div>
          <h1>Recall it. Keep it.</h1>
          <p>
            Try the meaning before you turn the word over. Honest recall is the
            work.
          </p>
        </div>
        <span className="pill">{due.length} due</span>
      </div>
      {error && (
        <LoadState
          loading={false}
          error={error}
          retry={() => setRetry((n) => n + 1)}
        />
      )}
      {(!ready || !now) && (
        <p className="loading-line" role="status">
          Opening your word review…
        </p>
      )}
      {ready && now > 0 && !error && !due.length && (
        <Empty
          title={
            done ? "You’ve finished this review" : "No words due right now"
          }
          detail={
            done ? (
              `${done} words reviewed. Forgotten words return in ten minutes; the others have been spaced out.`
            ) : Object.keys(progress.cards).length ? (
              <>
                Your words are scheduled for later. Continue your course or add
                a word from {library}.
              </>
            ) : (
              <>
                Complete your first lesson checkpoint, or add a word from{" "}
                {library}. It will appear here when it is time to recall it.
              </>
            )
          }
          href={done ? "/" : "/learn"}
          action={done ? "Back to today" : "Open your course"}
        />
      )}
      {!error && due.length > 0 && !word && (
        <p role="status" className="loading-line">
          Loading the words you need to remember…
        </p>
      )}
      {word && (
        <div className="exercise-surface">
          <div className="row between">
            <span className="small muted">{done} reviewed this session</span>
            <RotateCcw size={20} aria-hidden="true" />
          </div>
          <p className="zh large-word" lang="zh-Hans">
            {word.hanzi}
          </p>
          {progress.pinyin && <p className="word-pinyin">{word.pinyin}</p>}
          <div className="row between wrap">
            <p className="muted">What does it mean? Say it out loud.</p>
            <SpeakButton text={word.hanzi} label="Hear the word" />
          </div>
          {revealed !== word.id ? (
            <div className="exercise-footer">
              <p className="small muted">Don’t worry about being wrong.</p>
              <Button onClick={() => setRevealed(word.id)}>
                Reveal meaning
              </Button>
            </div>
          ) : (
            <>
              <div className="example-block">
                <h2>{word.en}</h2>
                <p className="zh" lang="zh-Hans">
                  {word.exampleZh}
                </p>
                <p>{word.exampleEn}</p>
                <SpeakButton text={word.exampleZh} label="Hear the example" />
              </div>
              <div className="rating-grid">
                {(["again", "hard", "good", "easy"] as Rating[]).map(
                  (rating) => {
                    const next = schedule(progress.cards[word.id], rating, now)
                    return (
                      <Button
                        key={rating}
                        variant={rating === "good" ? "default" : "outline"}
                        onClick={() => rate(rating, Date.now())}
                      >
                        <span>
                          {rating === "good" && (
                            <Check
                              size={16}
                              className="inline"
                              aria-hidden="true"
                            />
                          )}{" "}
                          {rating[0].toUpperCase() + rating.slice(1)}
                        </span>
                        <span className="small">
                          {rating === "again"
                            ? "10 minutes"
                            : next.last !== now
                              ? "Keep schedule"
                              : next.interval < 1
                                ? "12 hours"
                                : `${next.interval} ${next.interval === 1 ? "day" : "days"}`}
                        </span>
                      </Button>
                    )
                  }
                )}
              </div>
              <p className="small muted space-above" role="status">
                Again: forgot it. Hard: needed help. Good: recalled it. Easy:
                immediate and confident.
              </p>
            </>
          )}
        </div>
      )}
    </>
  )
}
