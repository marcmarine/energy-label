/**
 * @module energy-label
 */

import { PRODUCT_GROUPS } from './constants'
import EnergyLabel from './EnergyLabel'
import { appendTo, download, toDataURL } from './utils'

export type {
  ArrowData,
  ElectronicDisplaysData,
  EnergyClass,
  FlagOriginData,
  FreeFallReliabilityClass,
  HouseholdFridgesAndFreezersData,
  NoiseClass,
  RepairabilityClass,
  SmartphonesAndTabletsData,
  TemplateName,
  TemplatesData,
  WineStorageAppliancesData,
} from './definitions'
export * from './factories'
export * from './renderers'

export { appendTo, download, EnergyLabel, PRODUCT_GROUPS, toDataURL }
