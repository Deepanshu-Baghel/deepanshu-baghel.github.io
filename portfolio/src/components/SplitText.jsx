import { Fragment, memo } from 'react'

/**
 * Pre-split text for motion presets. Screen readers get the plain string; split spans are aria-hidden.
 *  mode 'words' | 'chars' — what the preset animates (.split-inner / .split-char)
 *  open  — masks don't clip (for presets that fly letters in from outside)
 *  halves — each char is also drawn as a top and bottom half (.half-top/.half-bot) for split/reassemble
 *  wipe  — each word mask carries an accent block (.split-wipe) for the cinematic wipe
 */
function SplitText({ text, mode = 'words', as: Tag = 'span', className = '', open, halves, wipe, innerRef, id }) {
  const words = text.split(' ')
  return (
    <Tag ref={innerRef} id={id} className={`split ${open ? 'split--open' : ''} ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <Fragment key={wi}>
            <span className="split-mask">
              <span className="split-inner">
                {mode === 'chars'
                  ? [...word].map((ch, ci) => (
                      <span className={`split-char ${halves ? 'has-halves' : ''}`} key={ci} style={{ '--i': ci, '--n': word.length }}>
                        {halves ? (
                          <>
                            <span className="half-base">{ch}</span>
                            <span className="half-top">{ch}</span>
                            <span className="half-bot">{ch}</span>
                          </>
                        ) : (
                          ch
                        )}
                      </span>
                    ))
                  : word}
              </span>
              {wipe && <span className="split-wipe" />}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}

export default memo(SplitText)
