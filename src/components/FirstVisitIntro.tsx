import { useEffect, useRef, useState } from 'react';
import { SparklesBackground } from './SparklesBackground';
import './FirstVisitIntro.css';

const message = 'BOOM 帮助运动者安全稳定地提升运动表现';
const seenKey = 'boom.firstVisitIntro.seen';

function shouldPlay() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !localStorage.getItem(seenKey);
  } catch {
    return false;
  }
}

export function FirstVisitIntro() {
  const [visible, setVisible] = useState(shouldPlay);
  const [count, setCount] = useState(0);
  const [entering, setEntering] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const entryHint = useRef<HTMLParagraphElement>(null);
  const complete = count === message.length;

  useEffect(() => {
    const element = dialog.current;
    if (!visible || !element) return;
    element.showModal();
    try {
      localStorage.setItem(seenKey, '1');
    } catch { /* The visitor can still dismiss the intro. */ }
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      element.close();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [visible]);

  useEffect(() => {
    if (!visible || complete || entering) return;
    const nextCharacter = window.setTimeout(() => setCount(count + 1), 95);
    return () => window.clearTimeout(nextCharacter);
  }, [visible, complete, entering, count]);

  useEffect(() => {
    if (complete) entryHint.current?.focus();
  }, [complete]);

  if (!visible) return null;
  return (
    <dialog
      ref={dialog}
      className="first-intro"
      aria-label={message}
      aria-describedby="first-intro-subtitle"
      data-complete={complete}
      data-entering={entering}
      onClick={() => { if (complete) setEntering(true); }}
      onKeyDown={event => {
        if (complete && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          setEntering(true);
        }
      }}
      onCancel={event => {
        event.preventDefault();
        setEntering(true);
      }}
      onAnimationEnd={event => {
        if (entering && event.target === event.currentTarget && event.animationName === 'intro-exit') {
          setVisible(false);
        }
      }}
    >
      <div className="first-intro-ripples" aria-hidden="true">
        {[0, 1, 2, 3].map(wave => (
          <span key={wave} style={{ animationDelay: `-${wave * 2}s` }} />
        ))}
      </div>
      <SparklesBackground intensity={1.65} />
      <div className="first-intro-content">
        <div className="first-intro-card">
          <strong aria-hidden="true">{message.slice(0, Math.min(count, 4))}</strong>
          <div className="first-intro-copy">
            <span className="first-intro-line" aria-hidden="true">
              <span className="first-intro-space">{message.slice(5)}</span>
              <span className="first-intro-typed">{message.slice(5, count)}{!complete && <i />}</span>
            </span>
            <p id="first-intro-subtitle">尊重身体，科学运动</p>
          </div>
        </div>
        {complete ? (
          <p ref={entryHint} className="first-intro-hint" tabIndex={-1}>点击任意位置进入</p>
        ) : (
          <button type="button" className="first-intro-action" onClick={() => setEntering(true)}>跳过</button>
        )}
      </div>
    </dialog>
  );
}
