import { describe, expect, it } from 'vitest'
import { electronicDisplaysTemplate } from './ElectronicDisplaysTemplate'

describe('Electronic Displays Template', () => {
  it('should generate a complete template with default settings', () => {
    expect(electronicDisplaysTemplate({})).toMatchSnapshot()
  })

  it.each(['NA', null] as const)(
    'should leave the HDR section out when energyClassHDR is %o',
    (energyClassHDR) => {
      // EPREL product 2882780 is a signage display without HDR.
      const svg = electronicDisplaysTemplate({
        energyClassHDR,
        powerOnModeSDR: 60.1,
        diagonalCm: 139.7,
      })

      expect(svg.match(/kWh\/1000h/g)).toHaveLength(1)
      expect(svg).toContain('>60</tspan>')
      expect(svg).toContain('>140 cm<')
      expect(svg).toContain('translate(0 -54.48)')
    },
  )
})
