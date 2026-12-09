/*
  A small QR code encoder, written here so the code comes from the URL and not
  from a picture, and so no third party is needed at load time.

  It covers what this site asks for: byte mode, error correction level M, and
  versions 1 to 3 (up to 42 characters). Anything longer throws, which is what
  we want: the caller must notice.
*/

const DATA_CODEWORDS = { 1: 16, 2: 28, 3: 44 } as const
const ECC_CODEWORDS = { 1: 10, 2: 16, 3: 26 } as const
/* Alignment pattern centres, minus the ones that would land on a finder. */
const ALIGN_CENTRES = { 1: [] as number[], 2: [6, 18], 3: [6, 22] } as const

type Version = 1 | 2 | 3

export type QrMatrix = { size: number; version: Version; mask: number; modules: boolean[][] }

/* --- Reed-Solomon over GF(256), polynomial 0x11D ------------------------- */

const EXP = new Uint8Array(512)
const LOG = new Uint8Array(256)
{
  let x = 1
  for (let i = 0; i < 255; i++) {
    EXP[i] = x
    LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]
}

function multiply(a: number, b: number) {
  return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]
}

/* Generator polynomial for `degree` error correction codewords. */
function generator(degree: number) {
  let poly = [1]
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0)
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= multiply(poly[j], EXP[i])
    }
    poly = next
  }
  return poly
}

function remainder(data: number[], degree: number) {
  const gen = generator(degree)
  const out = new Array<number>(degree).fill(0)
  for (const byte of data) {
    const factor = byte ^ out[0]
    out.shift()
    out.push(0)
    for (let i = 0; i < degree; i++) out[i] ^= multiply(gen[i + 1], factor)
  }
  return out
}

/* --- Bit stream ---------------------------------------------------------- */

function dataCodewords(bytes: number[], version: Version) {
  const capacity = DATA_CODEWORDS[version]
  const bits: number[] = []
  const push = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >> i) & 1)
  }
  push(0b0100, 4) // byte mode
  push(bytes.length, 8)
  for (const b of bytes) push(b, 8)
  if (bits.length > capacity * 8) throw new Error('QR payload does not fit this version')
  // Terminator, then pad to a whole byte.
  push(0, Math.min(4, capacity * 8 - bits.length))
  while (bits.length % 8) bits.push(0)
  const words: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j]
    words.push(byte)
  }
  // The two pad bytes the standard names.
  for (let i = 0; words.length < capacity; i++) words.push(i % 2 ? 0x11 : 0xec)
  return words
}

/* --- Matrix -------------------------------------------------------------- */

function blank(size: number) {
  return Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
}

function drawFinder(modules: boolean[][], reserved: boolean[][], cx: number, cy: number) {
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx
      const y = cy + dy
      if (x < 0 || y < 0 || y >= modules.length || x >= modules.length) continue
      const ring = Math.max(Math.abs(dx), Math.abs(dy))
      modules[y][x] = ring !== 2 && ring !== 4
      reserved[y][x] = true
    }
  }
}

function drawAlignment(modules: boolean[][], reserved: boolean[][], cx: number, cy: number) {
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const ring = Math.max(Math.abs(dx), Math.abs(dy))
      modules[cy + dy][cx + dx] = ring !== 1
      reserved[cy + dy][cx + dx] = true
    }
  }
}

/* The 15 bits of format information: 5 data bits, 10 BCH bits, mask 0x5412. */
function formatBits(mask: number) {
  const data = (0b00 << 3) | mask // 0b00 = error correction level M
  let rem = data << 10
  for (let i = 4; i >= 0; i--) if ((rem >> (i + 10)) & 1) rem ^= 0x537 << i
  return ((data << 10) | rem) ^ 0x5412
}

const bitAt = (value: number, i: number) => ((value >> i) & 1) === 1

function drawFormat(modules: boolean[][], mask: number) {
  const size = modules.length
  const bits = formatBits(mask)
  for (let i = 0; i <= 5; i++) modules[i][8] = bitAt(bits, i)
  modules[7][8] = bitAt(bits, 6)
  modules[8][8] = bitAt(bits, 7)
  modules[8][7] = bitAt(bits, 8)
  for (let i = 9; i < 15; i++) modules[8][14 - i] = bitAt(bits, i)
  for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = bitAt(bits, i)
  for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = bitAt(bits, i)
  modules[size - 8][8] = true // the dark module
}

function maskBit(mask: number, x: number, y: number) {
  switch (mask) {
    case 0:
      return (x + y) % 2 === 0
    case 1:
      return y % 2 === 0
    case 2:
      return x % 3 === 0
    case 3:
      return (x + y) % 3 === 0
    case 4:
      return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0
    case 5:
      return ((x * y) % 2) + ((x * y) % 3) === 0
    case 6:
      return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0
    default:
      return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
  }
}

/* The four penalty rules of the standard, used to pick the clearest mask. */
function penalty(modules: boolean[][]) {
  const size = modules.length
  let score = 0
  const line = (get: (i: number) => boolean) => {
    let run = 1
    for (let i = 1; i < size; i++) {
      if (get(i) === get(i - 1)) run++
      else {
        if (run >= 5) score += 3 + (run - 5)
        run = 1
      }
    }
    if (run >= 5) score += 3 + (run - 5)
  }
  for (let y = 0; y < size; y++) line((i) => modules[y][i])
  for (let x = 0; x < size; x++) line((i) => modules[i][x])

  for (let y = 0; y < size - 1; y++) {
    for (let x = 0; x < size - 1; x++) {
      const c = modules[y][x]
      if (c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) score += 3
    }
  }

  // 1:1:3:1:1 surrounded by four light modules, in both directions.
  const finderish = [true, false, true, true, true, false, true]
  const check = (get: (i: number) => boolean) => {
    for (let i = 0; i + 11 <= size; i++) {
      let hit = true
      for (let j = 0; j < 7 && hit; j++) hit = get(i + 2 + j) === finderish[j]
      if (!hit) continue
      if (!get(i) && !get(i + 1) && !get(i + 9) && !get(i + 10)) score += 40
    }
  }
  for (let y = 0; y < size; y++) check((i) => modules[y][i])
  for (let x = 0; x < size; x++) check((i) => modules[i][x])

  let dark = 0
  for (const row of modules) for (const cell of row) if (cell) dark++
  score += 10 * Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5)
  return score
}

export function qrMatrix(text: string): QrMatrix {
  const bytes = Array.from(new TextEncoder().encode(text))
  let version: Version | null = null
  for (const v of [1, 2, 3] as const) {
    if ((DATA_CODEWORDS[v] - 2) * 8 >= 4 + 8 + bytes.length * 8) {
      version = v
      break
    }
  }
  if (!version) throw new Error('QR payload is too long for version 3')

  const data = dataCodewords(bytes, version)
  const codewords = [...data, ...remainder(data, ECC_CODEWORDS[version])]

  const size = 17 + version * 4
  const modules = blank(size)
  const reserved = blank(size)

  // Finders, timing, alignment, dark module: every part that never changes.
  drawFinder(modules, reserved, 3, 3)
  drawFinder(modules, reserved, size - 4, 3)
  drawFinder(modules, reserved, 3, size - 4)
  for (let i = 8; i < size - 8; i++) {
    modules[6][i] = i % 2 === 0
    modules[i][6] = i % 2 === 0
    reserved[6][i] = true
    reserved[i][6] = true
  }
  for (const cy of ALIGN_CENTRES[version]) {
    for (const cx of ALIGN_CENTRES[version]) {
      if (reserved[cy][cx]) continue
      drawAlignment(modules, reserved, cx, cy)
    }
  }
  for (let i = 0; i <= 8; i++) {
    reserved[8][i] = true
    reserved[i][8] = true
  }
  for (let i = 0; i < 8; i++) reserved[8][size - 1 - i] = true
  for (let i = 0; i < 7; i++) reserved[size - 1 - i][8] = true

  // The data, in the two-module zigzag from the bottom right corner.
  let index = 0
  const total = codewords.length * 8
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j
        const upward = ((right + 1) & 2) === 0
        const y = upward ? size - 1 - vert : vert
        if (reserved[y][x]) continue
        modules[y][x] = index < total && bitAt(codewords[index >> 3], 7 - (index & 7))
        index++
      }
    }
  }

  // Try every mask and keep the one with the lowest penalty. Each candidate
  // starts from the same unmasked matrix, so the masks never stack.
  const base = modules.map((row) => [...row])
  let best = 0
  let bestScore = Infinity
  for (let mask = 0; mask < 8; mask++) {
    const candidate = base.map((row) => [...row])
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!reserved[y][x] && maskBit(mask, x, y)) candidate[y][x] = !candidate[y][x]
      }
    }
    drawFormat(candidate, mask)
    const score = penalty(candidate)
    if (score < bestScore) {
      bestScore = score
      best = mask
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!reserved[y][x] && maskBit(best, x, y)) modules[y][x] = !modules[y][x]
    }
  }
  drawFormat(modules, best)

  return { size, version, mask: best, modules }
}

/* One SVG path for the dark modules, in a box `quiet` modules larger. */
export function qrPath(matrix: QrMatrix, quiet = 2) {
  const parts: string[] = []
  matrix.modules.forEach((row, y) => {
    let run = 0
    row.forEach((dark, x) => {
      if (dark) run++
      else if (run) {
        parts.push(`M${x - run + quiet} ${y + quiet}h${run}v1h-${run}z`)
        run = 0
      }
    })
    if (run) parts.push(`M${row.length - run + quiet} ${y + quiet}h${run}v1h-${run}z`)
  })
  return { d: parts.join(''), box: matrix.size + quiet * 2 }
}
