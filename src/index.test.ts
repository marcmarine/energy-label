import { describe, expect, it } from 'vitest'
import * as index from './index'

describe('Index', () => {
  it('should export certain submodules', () => {
    ;[
      'appendTo',
      'createClassArrow',
      'createEnergyLabel',
      'createEnergyLabelFromEprel',
      'download',
      'EnergyLabel',
      'PRODUCT_GROUPS',
      'renderClassArrow',
      'renderElectronicDisplaysLabel',
      'renderRefrigeratingAppliancesLabel',
      'renderSmartphonesLabel',
      'toDataURL',
    ].forEach((moduleName) => {
      expect(Object.keys(index)).toContain(moduleName)
    })
  })
})
