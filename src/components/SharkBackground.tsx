// Static shark emblem behind the page. It stays dark, centred and faint.
// No canvas and no animation, so the page motion stays limited to fade-ins
// and hover states. It never takes pointer events.
export function SharkBackground() {
  return (
    <div aria-hidden="true" className="shark-layer">
      <img
        src="/models/nixor-shark-fallback.webp"
        alt=""
        className="shark-emblem"
        loading="eager"
        decoding="async"
      />
      <div className="shark-veil" />
    </div>
  )
}
