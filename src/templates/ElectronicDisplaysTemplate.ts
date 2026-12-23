import { ENERGY_CLASSES, FLAG_ORIGINS } from '../constants'
import type { EnergyClass, EnergyLabelBaseData } from '../definitions'
import { eprelQRCode } from '../eprel'
import { assertOneOf, escapeXml, mmToPx } from '../utils'
import {
  efficiencyScale,
  FONT_TEXT,
  header,
  labelName,
  separator,
} from './common'
import { renderSvg } from './render'

// The HDR section and the screen pictogram use the units of the official EPREL label (274.54 for 96 mm).
const OFFICIAL_UNITS_TO_PX = Number((mmToPx(96) / 274.53867).toFixed(4))

const PICTOGRAM_CENTER = 136.07

const NO_HDR_SHIFT = -54.48

export function electronicDisplaysTemplate(
  data: Partial<ElectronicDisplaysData>,
): string {
  validate(data)

  const width = mmToPx(96)
  const height = mmToPx(192)
  // 'NA' (as EPREL returns it) or null means the display doesn't support HDR; undefined shows a placeholder.
  const hasHDR = data.energyClassHDR !== 'NA' && data.energyClassHDR !== null

  return renderSvg(
    width,
    height,
    labelName(data.energyClass, data.supplierOrTrademark, data.modelIdentifier),
    [
      `<rect width="${width}" height="${height}" fill="#fff" />`,
      createHeader(data),
      createEfficiencyScale(data),
      createConsumption(data),
      `<g transform="scale(${OFFICIAL_UNITS_TO_PX})" fill="#000" font-family="${FONT_TEXT}">${hasHDR ? createHDR(data) : ''}${createScreen(data, hasHDR ? 0 : NO_HDR_SHIFT)}</g>`,
      `<text transform="translate(${mmToPx(90.6)} ${mmToPx(186.8)}) rotate(90)" fill="#000" font-family="${FONT_TEXT}" font-size="6pt" text-anchor="end">2019/2013</text>`,
    ],
  )
}

function validate(data: Partial<ElectronicDisplaysData>): void {
  assertOneOf('flagOrigin', data.flagOrigin, FLAG_ORIGINS)
  assertOneOf('energyClass', data.energyClass, ENERGY_CLASSES)
  assertOneOf('energyClassHDR', data.energyClassHDR, [...ENERGY_CLASSES, 'NA'])
}

function createHeader(data: Partial<ElectronicDisplaysData>): string {
  const {
    flagOrigin,
    eprelRegistrationNumber,
    supplierOrTrademark,
    modelIdentifier,
  } = data
  const qrCode = eprelQRCode('electronic-displays', eprelRegistrationNumber)

  return header(
    {
      flag: { x: 3, y: 2.5, width: 21 },
      logo: { x: 26, y: 4.8, width: 10 },
      qrCode: { x: 76, y: 2.5, width: 16 },
      left: 3,
      right: 92.3,
      textY: 24.7,
      fontSize: '12',
      separatorY: 26.4,
    },
    { flagOrigin, qrCode, supplierOrTrademark, modelIdentifier },
  )
}

function createEfficiencyScale(data: Partial<ElectronicDisplaysData>): string {
  const scale = efficiencyScale(
    {
      x: 3.1,
      y: 30.3,
      barWidths: [18.8, 24.3, 28.3, 31.4, 35.3, 39.2, 43.2],
      barHeight: 8.4,
      barGap: 1.5,
      tipWidth: 4.3,
      letter: { x: 2.7, fontSize: '19pt', offsetY: 14 },
      indicator: {
        x: 66.4,
        tipWidth: 7.4,
        width: 22.8,
        height: 11.9,
        letterX: 81.5,
        letterY: 9.4,
        fontSize: '32pt',
        textAnchor: 'middle',
      },
    },
    data.energyClass,
  )

  return `${scale}${separator(3, 92.3, 102.5)}`
}

function createConsumption(data: Partial<ElectronicDisplaysData>): string {
  return `<text x="${mmToPx(48)}" y="${mmToPx(116.5)}" fill="#000" font-family="${FONT_TEXT}" text-anchor="middle">
<tspan font-size="28pt" font-weight="bold">${escapeXml(round(data.powerOnModeSDR))}</tspan><tspan font-size="16pt" dx="11.9">kWh/1000h</tspan>
</text>
${separator(3, 92.3, 122.25)}`
}

function createHDR(data: Partial<ElectronicDisplaysData>): string {
  const selected: EnergyClass =
    data.energyClassHDR && data.energyClassHDR !== 'NA'
      ? data.energyClassHDR
      : 'A'
  const classes = ENERGY_CLASSES.map((cls) =>
    cls === selected
      ? `<tspan font-size="16" font-weight="bold">${cls}</tspan>`
      : `<tspan font-size="10" letter-spacing="0.7">${cls}</tspan>`,
  ).join('')

  return `<text x="${PICTOGRAM_CENTER}" y="379.9" text-anchor="middle">${classes}</text>
<path d="M175.17 386.97v35.68h-39.1v-35.68zm.59 36.26H96.39v-36.85h79.37zm-78.21-1.17h77v-34.52h-77Z"/>
<path d="M119.13 395.9a1 1 0 0 1 .15-.5.6.6 0 0 1 .52-.2h3.56q.43 0 .54.23a1 1 0 0 1 .1.48v19.13a1 1 0 0 1-.1.46q-.1.22-.54.22h-3.56a.6.6 0 0 1-.67-.68v-7.9h-6v7.9a1 1 0 0 1-.11.46q-.1.22-.54.22h-3.54a.6.6 0 0 1-.68-.68V395.9a1 1 0 0 1 .15-.51.6.6 0 0 1 .52-.2h3.56q.44 0 .54.23a1 1 0 0 1 .1.48v7.12h6zm9.7 19.8a.7.7 0 0 1-.57-.17 1 1 0 0 1-.14-.5v-19.12a1 1 0 0 1 .14-.5.6.6 0 0 1 .54-.17h6.69a10 10 0 0 1 4.42.83 7 7 0 0 1 2.76 2.22 9 9 0 0 1 1.43 3.24 18 18 0 0 1 .4 3.89 19 19 0 0 1-.4 3.93 9 9 0 0 1-1.4 3.28 7 7 0 0 1-2.76 2.25 10 10 0 0 1-4.45.83zm10.62-10.08a8.6 8.6 0 0 0-1-4.78 3.7 3.7 0 0 0-3.25-1.51h-2.18v12.28h2a5 5 0 0 0 1.87-.32 3.4 3.4 0 0 0 1.4-1 5 5 0 0 0 .92-1.85 10 10 0 0 0 .32-2.78z"/>
<path fill="#fff" d="M163.64 414.94a.7.7 0 0 1 0 .55.5.5 0 0 1-.45.22h-3.78a2 2 0 0 1-.75-.14 1 1 0 0 1-.44-.54l-3.13-7.12h-2v7.13a1 1 0 0 1-.11.46q-.1.22-.54.22h-3.53a.7.7 0 0 1-.57-.18 1 1 0 0 1-.14-.5v-19.16a1 1 0 0 1 .14-.48.7.7 0 0 1 .57-.2h7.52a8 8 0 0 1 2.44.37 7 7 0 0 1 2.16 1.13 6 6 0 0 1 1.54 1.94 6 6 0 0 1 .58 2.82 8 8 0 0 1-.17 1.59 6 6 0 0 1-.57 1.56 6 6 0 0 1-1 1.37 6 6 0 0 1-1.57 1.06l3.78 7.9zm-5.46-13.4a1.9 1.9 0 0 0-.72-1.7 3 3 0 0 0-1.8-.5h-2.52v4.6h2.46a4 4 0 0 0 .86-.08 2 2 0 0 0 .84-.34 2 2 0 0 0 .63-.73 3 3 0 0 0 .25-1.25M142.67 398.29a7 7 0 0 0-2.76-2.22 10 10 0 0 0-3.84-.82v4.17a3.4 3.4 0 0 1 2.33 1.43 8.6 8.6 0 0 1 1 4.78 10 10 0 0 1-.32 2.78 5 5 0 0 1-.91 1.85 3.4 3.4 0 0 1-1.41 1 5 5 0 0 1-.74.2v4.2a10 10 0 0 0 3.87-.81 7 7 0 0 0 2.76-2.25 9 9 0 0 0 1.4-3.28 19 19 0 0 0 .4-3.93 18 18 0 0 0-.4-3.9 9 9 0 0 0-1.43-3.23z"/>
<text x="${PICTOGRAM_CENTER}" y="440.12" text-anchor="middle"><tspan font-size="16" font-weight="bold">${escapeXml(round(data.powerOnModeHDR))}</tspan><tspan font-size="10" dx="6">kWh/1000h</tspan></text>`
}

function createScreen(
  data: Partial<ElectronicDisplaysData>,
  shiftY: number,
): string {
  const {
    resolutionHorizontalPixels = 'XXXX',
    resolutionVerticalPixels = 'YYYY',
    diagonalInch = 'XY',
  } = data

  return `<g transform="translate(0 ${shiftY})" font-size="9">
<path d="M131.91 525.02v7.09h8.32v-7.09zm22.34 8.98v-2.5h-36v2.5zm-52.34-12.62 6.96-1.08-2.32-4.22zm70.02-38.48-6.97 1.08 2.33 4.22z"/>
<path d="M97.81 526.11V478.74h76.51v47.37z" fill="none" stroke="#000" stroke-width="2.86" stroke-linejoin="round"/>
<path d="m106.34 518.95 61.17-33.62" stroke="#000" stroke-width="0.71"/>
<text x="${PICTOGRAM_CENTER}" y="472.93" text-anchor="middle">${escapeXml(resolutionHorizontalPixels)} px</text>
<text transform="translate(182 502.43) rotate(90)" text-anchor="middle">${escapeXml(resolutionVerticalPixels)} px</text>
<g transform="translate(136.93 502.14) rotate(-28.61)" text-anchor="middle">
<text y="-4.39">${escapeXml(round(data.diagonalCm))} cm</text>
<text y="10.62">${escapeXml(diagonalInch)}″</text>
</g>
</g>`
}

function round(value?: number | null): number | string {
  return typeof value === 'number' ? Math.round(value) : 'XYZ'
}

export interface ElectronicDisplaysData extends EnergyLabelBaseData {
  /** `'NA'` (as EPREL returns it) or `null` leaves the HDR section out. */
  energyClassHDR: EnergyClass | 'NA' | null
  /** On-mode power in watts, as declared in EPREL. The label shows it rounded, as kWh/1000h. */
  powerOnModeSDR: number
  powerOnModeHDR: number | null
  diagonalCm: number
  diagonalInch: number
  resolutionHorizontalPixels: number
  resolutionVerticalPixels: number
}
