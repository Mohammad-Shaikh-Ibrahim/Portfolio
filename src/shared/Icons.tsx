export function ArrowIcon({ down = false }: { down?: boolean }) {
  return <svg className="inline-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d={down ? 'M8 3v10m-4-4 4 4 4-4' : 'M4 12 12 4M5 4h7v7'} />
  </svg>
}
