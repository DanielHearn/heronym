import { useLayoutEffect, useRef } from 'react'
import './FitName.less'

const MIN_SCALE = 0.4
const SCALE_STEP = 0.04

// Shows a name in a box whose height never changes, shrinking the text until it
// fits, so a long name can't push the rest of the page down.
export default function FitName({ name }: { name: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const box = boxRef.current
    const text = textRef.current
    if (!box || !text) return
    let active = true

    function fit() {
      if (!active || !box || !text) return
      let scale = 1
      text.style.fontSize = `${scale}em`
      while (
        scale > MIN_SCALE &&
        (text.offsetHeight > box.clientHeight || text.scrollWidth > box.clientWidth)
      ) {
        scale -= SCALE_STEP
        text.style.fontSize = `${scale}em`
      }
    }

    fit()
    // The display font loads after the first render and changes the text width.
    void document.fonts?.ready.then(fit)
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [name])

  return (
    <div className="name" ref={boxRef}>
      <span className="name-text" ref={textRef}>
        {name}
      </span>
    </div>
  )
}
