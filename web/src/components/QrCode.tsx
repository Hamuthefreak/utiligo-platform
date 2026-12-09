import { qrMatrix, qrPath } from '../lib/qr'

/*
  The QR code on the one-page sheet. It is drawn from the address, module by
  module, at render time: no picture file, no service, and it prints sharp
  because it is vector. The white box around it is part of the code: a scanner
  needs that quiet zone.
*/
export function QrCode({ url, label, className }: { url: string; label: string; className?: string }) {
  const { d, box } = qrPath(qrMatrix(url))
  return (
    <svg viewBox={`0 0 ${box} ${box}`} className={className} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect className="qr-bg" width={box} height={box} fill="#ffffff" />
      <path className="qr-fg" d={d} fill="#121511" />
    </svg>
  )
}
