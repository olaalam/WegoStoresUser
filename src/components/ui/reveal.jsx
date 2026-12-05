import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Reveal wraps children and animates them into view when scrolled to.
 * Uses IntersectionObserver, so it is cheap and only runs once.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className] Extra classes for the wrapper
 * @param {number} [props.delay] Delay in ms before the entrance starts
 * @param {'up'|'fade'|'scale'} [props.from] Entrance direction/style
 * @param {boolean} [props.as] Render as this element (default "div")
 * @param {number} [props.threshold] Portion of the element that must be visible (0-1)
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = 'up',
  as: Comp = 'div',
  threshold = 0.12,
  ...props
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <Comp
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        'reveal-init',
        from === 'fade' && 'reveal-from-fade',
        from === 'scale' && 'reveal-from-scale',
        visible && 'reveal-visible',
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

/**
 * RevealGroup renders children each inside a Reveal with an incremental delay.
 */
export function RevealGroup({ children, stagger = 80, from = 'up', className, ...props }) {
  return (
    <div className={className} {...props}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <Reveal key={child?.key ?? index} delay={index * stagger} from={from}>
              {child}
            </Reveal>
          ))
        : children}
    </div>
  )
}
