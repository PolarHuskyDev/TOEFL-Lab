import { cn } from '@/lib/utils'
import { Translatable } from './Translate'

/** Renders the reading text of a passage item according to its kind. */
export function PassageView({ item }) {
  if (item.kind === 'messages') return <Messages messages={item.messages} />

  if (item.kind === 'academic') {
    return (
      <article className="flex flex-col gap-3">
        {item.title && (
          <h3 className="text-lg font-semibold">
            <Translatable text={item.title} />
          </h3>
        )}
        {item.body.map((p, i) => (
          <p key={i} className="indent-6 text-base leading-relaxed">
            <Translatable text={p} />
          </p>
        ))}
      </article>
    )
  }

  return (
    <article className="flex flex-col gap-2">
      {item.author && (
        <div className="flex items-center gap-2 pb-1">
          <Avatar name={item.author} />
          <span className="font-semibold">{item.author}</span>
        </div>
      )}
      {item.title && (
        <h3 className="font-semibold">
          <Translatable text={item.title} />
        </h3>
      )}
      {item.fields && (
        <dl className="flex flex-col text-base">
          {item.fields.map((f) => (
            <div key={f.label}>
              <dt className="inline font-semibold"><Translatable text={f.label} />: </dt>
              <dd className="inline break-words">
                <Translatable text={f.value} />
              </dd>
            </div>
          ))}
        </dl>
      )}
      {item.body.map((p, i) => (
        <p key={i} className="text-base leading-relaxed">
          <Translatable text={p} />
        </p>
      ))}
    </article>
  )
}

function Messages({ messages }) {
  const first = messages[0]?.from
  return (
    <ul className="flex flex-col gap-3">
      {messages.map((m, i) => {
        const mine = m.from !== first
        return (
          <li key={i} className={cn('flex items-end gap-2', mine && 'flex-row-reverse')}>
            <Avatar name={m.from} />
            <div className={cn('max-w-[80%] rounded-2xl px-3 py-2', mine ? 'bg-sky-500/15' : 'bg-muted')}>
              <p className="text-xs font-semibold text-muted-foreground">{m.from}</p>
              <p className="text-base">
                <Translatable text={m.text} />
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Avatar({ name }) {
  return (
    <span
      aria-hidden
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold"
    >
      {name[0]}
    </span>
  )
}
