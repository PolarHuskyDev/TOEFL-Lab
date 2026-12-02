import { cn } from '@/lib/utils'
import { DISCUSSION_MIN_WORDS, wordCount } from './model'

/** Text box without spell check, like the real test. */
export function ResponseBox({ value, onChange, readOnly = false, minWords, label }) {
  const words = wordCount(value)
  return (
    <div className="flex flex-col gap-1.5">
      <textarea
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={readOnly}
        aria-label={label}
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="sentences"
        placeholder={readOnly ? 'No response' : 'Write your response here…'}
        className={cn(
          'min-h-64 w-full resize-y rounded-lg border bg-background p-3 text-base leading-relaxed outline-none transition-colors',
          'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:min-h-80',
          readOnly && 'bg-muted/40',
        )}
      />
      <p className={cn('text-right text-xs tabular-nums text-muted-foreground', minWords && words >= minWords && 'text-green-700 dark:text-green-400')}>
        {words} word{words === 1 ? '' : 's'}
        {minWords ? ` · aim for ${minWords}+` : ''}
      </p>
    </div>
  )
}

export function EmailPrompt({ email }) {
  return (
    <div className="flex flex-col gap-3 text-base leading-relaxed">
      <p>{email.scenario}</p>
      <p className="font-semibold">{email.instruction}</p>
      <ul className="list-disc pl-5">
        {email.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">Write as much as you can and in complete sentences.</p>
    </div>
  )
}

export function EmailHeader({ email }) {
  return (
    <div className="flex flex-col gap-0.5 text-sm">
      <p>
        <span className="font-semibold">To:</span> {email.to}
      </p>
      <p>
        <span className="font-semibold">Subject:</span> {email.subject}
      </p>
    </div>
  )
}

function Post({ name, role, children }) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
          role === 'professor' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
        )}
        aria-hidden
      >
        {name.charAt(0)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-base leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

export function DiscussionPrompt({ discussion }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-sm text-muted-foreground">
        <p>
          Your professor is teaching a class on {discussion.course}. Write a post responding to the professor’s question.
          Express and support your opinion and make a contribution to the discussion in your own words. An effective
          response will contain at least {DISCUSSION_MIN_WORDS} words.
        </p>
      </div>
      <Post name="Professor" role="professor">
        {discussion.professor}
      </Post>
      {discussion.students.map((s, i) => (
        <Post key={i} name={s.name ?? `Student ${i + 1}`}>
          {s.text}
        </Post>
      ))}
    </div>
  )
}
