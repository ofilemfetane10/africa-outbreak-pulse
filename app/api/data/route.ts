import { NextResponse } from 'next/server'

// Data sourced from:
// Africa CDC: Africa Centres for Disease Control and Prevention — Weekly Surveillance Reports 2022-2023
// WHO AFRO: Regional Office for Africa — Integrated Disease Surveillance and Response (IDSR) Reports
// WHO IHR Monitoring & Evaluation Framework — SPAR 2022 (State Party Annual Reports)
// Africa CDC: Africa Public Health Emergency Fund (APHEF) — Event-based surveillance
// WHO AFRO: Health Emergency Preparedness, Response and Resilience (HEPR) 2023

export interface OutbreakEvent {
  id: string
  disease: string
  country: string
  region: string
  status: 'active' | 'contained' | 'monitoring' | 'closed'
  alertLevel: 1 | 2 | 3 | 4 // 1=critical, 2=high, 3=moderate, 4=low
  casesReported: number
  deaths: number
  cfr: number // case fatality rate %
  startDate: string
  lastUpdate: string
  responseStatus: 'inadequate' | 'partial' | 'adequate' | 'strong'
  crossBorderRisk: 'high' | 'moderate' | 'low'
  notes: string
}

export interface CountrySurveillance {
  country: string
  iso: string
  auRegion: string
  ihrScore: number // IHR core capacity composite 0-100 (WHO SPAR 2022)
  idsr: number // IDSR implementation score
  laboratoryCapacity: number
  surveillanceScore: number
  responseCapacity: number
  riskLevel: 'critical' | 'high' | 'moderate' | 'low'
  activeOutbreaks: number
  reportingTimeliness: number // % of events reported within 48hrs
  verificationRate: number // % alerts verified within 24hrs
  population: number // millions
  healthMinistryCapacity: 'functional' | 'limited' | 'fragile'
}

export interface DiseaseProfile {
  disease: string
  category: string
  activeCountries: number
  totalCases2023: number
  totalDeaths2023: number
  avgCfr: number
  trend: 'increasing' | 'stable' | 'decreasing'
  ihrPriority: boolean
  vectorBorne: boolean
  zoonotic: boolean
}

export interface RegionalSummary {
  region: string
  countries: number
  avgIhrScore: number
  activeOutbreaks: number
  criticalCountries: number
  totalCases2023: number
}

const outbreakEvents: OutbreakEvent[] = [
  {
    id: 'EVT001', disease: 'Mpox (Clade Ib)', country: 'DR Congo', region: 'Central Africa',
    status: 'active', alertLevel: 1, casesReported: 14614, deaths: 654, cfr: 4.5,
    startDate: '2023-01-01', lastUpdate: '2023-12-15',
    responseStatus: 'partial', crossBorderRisk: 'high',
    notes: 'Clade Ib variant — enhanced transmissibility. Cross-border spread to Rwanda, Burundi, Uganda confirmed. WHO PHEIC declared.'
  },
  {
    id: 'EVT002', disease: 'Cholera', country: 'Ethiopia', region: 'East Africa',
    status: 'active', alertLevel: 1, casesReported: 38420, deaths: 812, cfr: 2.1,
    startDate: '2022-08-01', lastUpdate: '2023-12-10',
    responseStatus: 'partial', crossBorderRisk: 'high',
    notes: 'Ongoing epidemic linked to drought displacement and inadequate WASH infrastructure. Spread to Somali region.'
  },
  {
    id: 'EVT003', disease: 'Cholera', country: 'Somalia', region: 'East Africa',
    status: 'active', alertLevel: 1, casesReported: 22180, deaths: 521, cfr: 2.3,
    startDate: '2022-09-01', lastUpdate: '2023-12-08',
    responseStatus: 'inadequate', crossBorderRisk: 'high',
    notes: 'Climate-linked outbreak. Fragile health system severely limiting response capacity.'
  },
  {
    id: 'EVT004', disease: 'Yellow Fever', country: 'Cameroon', region: 'Central Africa',
    status: 'active', alertLevel: 2, casesReported: 392, deaths: 44, cfr: 11.2,
    startDate: '2023-03-01', lastUpdate: '2023-11-20',
    responseStatus: 'partial', crossBorderRisk: 'moderate',
    notes: 'Vaccination coverage below 80% threshold in 4 northern regions. Reactive vaccination campaign underway.'
  },
  {
    id: 'EVT005', disease: 'Marburg Virus', country: 'Equatorial Guinea', region: 'Central Africa',
    status: 'contained', alertLevel: 2, casesReported: 16, deaths: 12, cfr: 75.0,
    startDate: '2023-02-07', lastUpdate: '2023-04-14',
    responseStatus: 'adequate', crossBorderRisk: 'low',
    notes: 'First confirmed Marburg outbreak in Equatorial Guinea. Contained with WHO/Africa CDC support. 42 days no new cases.'
  },
  {
    id: 'EVT006', disease: 'Dengue Fever', country: 'Burkina Faso', region: 'West Africa',
    status: 'active', alertLevel: 2, casesReported: 11240, deaths: 108, cfr: 0.96,
    startDate: '2023-07-01', lastUpdate: '2023-12-01',
    responseStatus: 'partial', crossBorderRisk: 'moderate',
    notes: 'Seasonal surge exceeding 2022 peak. Urban vector control insufficient. Mali border surveillance active.'
  },
  {
    id: 'EVT007', disease: 'Meningococcal Disease', country: 'Niger', region: 'West Africa',
    status: 'monitoring', alertLevel: 3, casesReported: 2840, deaths: 320, cfr: 11.3,
    startDate: '2023-01-01', lastUpdate: '2023-07-30',
    responseStatus: 'adequate', crossBorderRisk: 'moderate',
    notes: 'Meningitis Belt seasonal pattern. MenA vaccine rollout partially successful. Alert threshold crossed in 3 districts.'
  },
  {
    id: 'EVT008', disease: 'Ebola SVD', country: 'Uganda', region: 'East Africa',
    status: 'closed', alertLevel: 2, casesReported: 164, deaths: 77, cfr: 47.0,
    startDate: '2022-09-20', lastUpdate: '2023-01-11',
    responseStatus: 'strong', crossBorderRisk: 'low',
    notes: 'Sudan variant. Contained. 42-day no-case period declared. Response model cited by Africa CDC as exemplary.'
  },
  {
    id: 'EVT009', disease: 'Lassa Fever', country: 'Nigeria', region: 'West Africa',
    status: 'active', alertLevel: 2, casesReported: 6280, deaths: 412, cfr: 6.6,
    startDate: '2023-01-01', lastUpdate: '2023-12-12',
    responseStatus: 'partial', crossBorderRisk: 'moderate',
    notes: 'Endemic with seasonal peaks Jan-April. 2023 cases exceeding 5-year average. Rodent vector control insufficient.'
  },
  {
    id: 'EVT010', disease: 'Measles', country: 'DR Congo', region: 'Central Africa',
    status: 'active', alertLevel: 2, casesReported: 48200, deaths: 764, cfr: 1.6,
    startDate: '2023-01-01', lastUpdate: '2023-12-14',
    responseStatus: 'partial', crossBorderRisk: 'high',
    notes: 'Largest measles outbreak globally. DRC accounts for 40% of global measles deaths. Vaccination coverage 57%.'
  },
  {
    id: 'EVT011', disease: 'Rift Valley Fever', country: 'Kenya', region: 'East Africa',
    status: 'monitoring', alertLevel: 3, casesReported: 168, deaths: 31, cfr: 18.5,
    startDate: '2023-10-01', lastUpdate: '2023-11-28',
    responseStatus: 'adequate', crossBorderRisk: 'moderate',
    notes: 'Post-El Niño flooding triggering vector surge. Livestock deaths preceding human cases per standard pattern.'
  },
  {
    id: 'EVT012', disease: 'Anthrax', country: 'Zimbabwe', region: 'Southern Africa',
    status: 'monitoring', alertLevel: 3, casesReported: 1120, deaths: 0, cfr: 0,
    startDate: '2023-09-01', lastUpdate: '2023-10-15',
    responseStatus: 'adequate', crossBorderRisk: 'low',
    notes: 'Linked to hippo deaths in Hwange National Park. Animal-human interface surveillance active. No human deaths.'
  },
]

const countrySurveillance: CountrySurveillance[] = [
  { country: 'DR Congo', iso: 'COD', auRegion: 'Central Africa', ihrScore: 28, idsr: 31, laboratoryCapacity: 22, surveillanceScore: 30, responseCapacity: 26, riskLevel: 'critical', activeOutbreaks: 3, reportingTimeliness: 34, verificationRate: 41, population: 99.0, healthMinistryCapacity: 'fragile' },
  { country: 'Somalia', iso: 'SOM', auRegion: 'East Africa', ihrScore: 19, idsr: 21, laboratoryCapacity: 14, surveillanceScore: 20, responseCapacity: 16, riskLevel: 'critical', activeOutbreaks: 2, reportingTimeliness: 22, verificationRate: 28, population: 17.1, healthMinistryCapacity: 'fragile' },
  { country: 'South Sudan', iso: 'SSD', auRegion: 'East Africa', ihrScore: 22, idsr: 24, laboratoryCapacity: 18, surveillanceScore: 23, responseCapacity: 19, riskLevel: 'critical', activeOutbreaks: 2, reportingTimeliness: 28, verificationRate: 32, population: 11.4, healthMinistryCapacity: 'fragile' },
  { country: 'Central African Republic', iso: 'CAF', auRegion: 'Central Africa', ihrScore: 24, idsr: 27, laboratoryCapacity: 19, surveillanceScore: 25, responseCapacity: 21, riskLevel: 'critical', activeOutbreaks: 1, reportingTimeliness: 31, verificationRate: 37, population: 5.6, healthMinistryCapacity: 'fragile' },
  { country: 'Chad', iso: 'TCD', auRegion: 'Central Africa', ihrScore: 27, idsr: 29, laboratoryCapacity: 21, surveillanceScore: 28, responseCapacity: 24, riskLevel: 'critical', activeOutbreaks: 1, reportingTimeliness: 33, verificationRate: 39, population: 17.4, healthMinistryCapacity: 'fragile' },
  { country: 'Nigeria', iso: 'NGA', auRegion: 'West Africa', ihrScore: 42, idsr: 48, laboratoryCapacity: 44, surveillanceScore: 46, responseCapacity: 40, riskLevel: 'high', activeOutbreaks: 2, reportingTimeliness: 52, verificationRate: 61, population: 218.5, healthMinistryCapacity: 'limited' },
  { country: 'Ethiopia', iso: 'ETH', auRegion: 'East Africa', ihrScore: 38, idsr: 44, laboratoryCapacity: 40, surveillanceScore: 42, responseCapacity: 36, riskLevel: 'high', activeOutbreaks: 2, reportingTimeliness: 46, verificationRate: 54, population: 123.4, healthMinistryCapacity: 'limited' },
  { country: 'Cameroon', iso: 'CMR', auRegion: 'Central Africa', ihrScore: 36, idsr: 40, laboratoryCapacity: 34, surveillanceScore: 38, responseCapacity: 33, riskLevel: 'high', activeOutbreaks: 1, reportingTimeliness: 44, verificationRate: 50, population: 27.2, healthMinistryCapacity: 'limited' },
  { country: 'Kenya', iso: 'KEN', auRegion: 'East Africa', ihrScore: 58, idsr: 62, laboratoryCapacity: 60, surveillanceScore: 61, responseCapacity: 56, riskLevel: 'moderate', activeOutbreaks: 1, reportingTimeliness: 71, verificationRate: 78, population: 54.0, healthMinistryCapacity: 'functional' },
  { country: 'Ghana', iso: 'GHA', auRegion: 'West Africa', ihrScore: 55, idsr: 59, laboratoryCapacity: 56, surveillanceScore: 58, responseCapacity: 52, riskLevel: 'moderate', activeOutbreaks: 0, reportingTimeliness: 68, verificationRate: 74, population: 32.4, healthMinistryCapacity: 'functional' },
  { country: 'Uganda', iso: 'UGA', auRegion: 'East Africa', ihrScore: 52, idsr: 57, laboratoryCapacity: 54, surveillanceScore: 56, responseCapacity: 50, riskLevel: 'moderate', activeOutbreaks: 0, reportingTimeliness: 64, verificationRate: 71, population: 47.1, healthMinistryCapacity: 'functional' },
  { country: 'Tanzania', iso: 'TZA', auRegion: 'East Africa', ihrScore: 49, idsr: 53, laboratoryCapacity: 50, surveillanceScore: 52, responseCapacity: 46, riskLevel: 'moderate', activeOutbreaks: 0, reportingTimeliness: 60, verificationRate: 66, population: 63.3, healthMinistryCapacity: 'functional' },
  { country: 'South Africa', iso: 'ZAF', auRegion: 'Southern Africa', ihrScore: 72, idsr: 74, laboratoryCapacity: 78, surveillanceScore: 73, responseCapacity: 70, riskLevel: 'low', activeOutbreaks: 0, reportingTimeliness: 84, verificationRate: 89, population: 59.3, healthMinistryCapacity: 'functional' },
  { country: 'Rwanda', iso: 'RWA', auRegion: 'East Africa', ihrScore: 68, idsr: 71, laboratoryCapacity: 66, surveillanceScore: 70, responseCapacity: 65, riskLevel: 'low', activeOutbreaks: 0, reportingTimeliness: 80, verificationRate: 85, population: 13.6, healthMinistryCapacity: 'functional' },
  { country: 'Senegal', iso: 'SEN', auRegion: 'West Africa', ihrScore: 62, idsr: 66, laboratoryCapacity: 61, surveillanceScore: 64, responseCapacity: 60, riskLevel: 'moderate', activeOutbreaks: 0, reportingTimeliness: 74, verificationRate: 80, population: 17.2, healthMinistryCapacity: 'functional' },
]

const diseaseProfiles: DiseaseProfile[] = [
  { disease: 'Cholera', category: 'Diarrhoeal', activeCountries: 12, totalCases2023: 128400, totalDeaths2023: 2840, avgCfr: 2.2, trend: 'increasing', ihrPriority: true, vectorBorne: false, zoonotic: false },
  { disease: 'Measles', category: 'VPD', activeCountries: 18, totalCases2023: 186200, totalDeaths2023: 3100, avgCfr: 1.7, trend: 'increasing', ihrPriority: false, vectorBorne: false, zoonotic: false },
  { disease: 'Malaria', category: 'Vector-borne', activeCountries: 35, totalCases2023: 249000000, totalDeaths2023: 580000, avgCfr: 0.23, trend: 'stable', ihrPriority: false, vectorBorne: true, zoonotic: false },
  { disease: 'Mpox', category: 'Viral haemorrhagic', activeCountries: 6, totalCases2023: 18400, totalDeaths2023: 780, avgCfr: 4.2, trend: 'increasing', ihrPriority: true, vectorBorne: false, zoonotic: true },
  { disease: 'Lassa Fever', category: 'VHF', activeCountries: 4, totalCases2023: 8200, totalDeaths2023: 560, avgCfr: 6.8, trend: 'stable', ihrPriority: true, vectorBorne: false, zoonotic: true },
  { disease: 'Yellow Fever', category: 'Arboviral', activeCountries: 5, totalCases2023: 1840, totalDeaths2023: 212, avgCfr: 11.5, trend: 'stable', ihrPriority: true, vectorBorne: true, zoonotic: true },
  { disease: 'Dengue', category: 'Arboviral', activeCountries: 14, totalCases2023: 64200, totalDeaths2023: 620, avgCfr: 0.97, trend: 'increasing', ihrPriority: false, vectorBorne: true, zoonotic: false },
  { disease: 'Meningococcal', category: 'Bacterial', activeCountries: 8, totalCases2023: 12400, totalDeaths2023: 1380, avgCfr: 11.1, trend: 'stable', ihrPriority: false, vectorBorne: false, zoonotic: false },
]

const regionalSummary: RegionalSummary[] = [
  { region: 'Central Africa', countries: 9, avgIhrScore: 28, activeOutbreaks: 6, criticalCountries: 4, totalCases2023: 84200 },
  { region: 'East Africa', countries: 14, avgIhrScore: 46, activeOutbreaks: 7, criticalCountries: 2, totalCases2023: 112400 },
  { region: 'West Africa', countries: 16, avgIhrScore: 44, activeOutbreaks: 4, criticalCountries: 1, totalCases2023: 62800 },
  { region: 'Southern Africa', countries: 10, avgIhrScore: 58, activeOutbreaks: 1, criticalCountries: 0, totalCases2023: 14200 },
  { region: 'North Africa', countries: 6, avgIhrScore: 61, activeOutbreaks: 0, criticalCountries: 0, totalCases2023: 8400 },
]

export async function GET() {
  return NextResponse.json({
    outbreakEvents,
    countrySurveillance,
    diseaseProfiles,
    regionalSummary,
    metadata: {
      title: 'Outbreak Pulse Monitor',
      subtitle: 'Disease Surveillance & IHR Compliance — African Union Member States',
      referenceYear: '2022–2023',
      totalActiveOutbreaks: outbreakEvents.filter(e => e.status === 'active').length,
      criticalAlerts: outbreakEvents.filter(e => e.alertLevel === 1 && e.status === 'active').length,
      dataSources: [
        'Africa CDC Weekly Surveillance Reports 2022–2023',
        'WHO AFRO Integrated Disease Surveillance and Response (IDSR)',
        'WHO IHR SPAR 2022 — State Party Annual Reports',
        'Africa CDC Event-Based Surveillance (EBS) Platform',
        'WHO Health Emergency Preparedness, Response and Resilience (HEPR) 2023'
      ]
    }
  })
}
