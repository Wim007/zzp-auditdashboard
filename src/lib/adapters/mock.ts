import type { ApmAdapter } from './interface'
import type { CZO, Document, Kwartaalaudit, Opdracht, Toegangslog, Zorginstelling } from '@/types'

// ─── Seed-data (§10 van de bouwopdracht) ───────────────────────────────────

const LINDEN_ID = 'inst-linden'
const ANDERE_ID = 'inst-andere'
const DERDE_ID = 'inst-derde'

const zorginstellingen: Zorginstelling[] = [
  {
    id: LINDEN_ID,
    naam: 'Thuiszorg De Linden B.V.',
    contactEmail: 'zorginkoop@delinden.nl',
    contactTelefoon: '020-1234567',
    adres: 'Lindenstraat 12, 1234 AB Amsterdam',
  },
  {
    id: ANDERE_ID,
    naam: 'Zorggroep Noord B.V.',
    contactEmail: 'inkoop@zorggroepnoord.nl',
    contactTelefoon: '030-9876543',
    adres: 'Noordplein 5, 3500 CD Utrecht',
  },
  {
    id: DERDE_ID,
    naam: 'Stichting Zorghart',
    contactEmail: 'planning@zorghart.nl',
    contactTelefoon: '040-5554433',
    adres: 'Hartkade 8, 5600 AA Eindhoven',
  },
]

const czos: CZO[] = [
  {
    id: 'czo-1',
    naam: 'Fatima Youssef',
    bedrijfsnaam: 'Youssef Zorgverlening',
    bigNummer: '19001234501',
    kvkNummer: '87654321',
    status: 'ACTIEF',
    eigenTarief: 48,
    functie: 'Verzorgende IG niveau 3',
    email: 'f.youssef@zzpzorg.nl',
    website: 'https://youssefzorgverlening.nl',
    linkedinUrl: 'https://linkedin.com/in/fatima-youssef-zorg',
  },
  {
    id: 'czo-2',
    naam: 'Jan de Vries',
    bedrijfsnaam: 'De Vries Thuiszorg',
    bigNummer: '29002345602',
    kvkNummer: '76543210',
    status: 'ACTIEF',
    eigenTarief: 52,
    functie: 'Verzorgende IG niveau 3',
    email: 'j.devries@zzpzorg.nl',
    website: 'https://devriestuiszorg.nl',
    linkedinUrl: 'https://linkedin.com/in/jan-de-vries-thuiszorg',
  },
  {
    id: 'czo-3',
    naam: 'Miriam Bakker',
    bedrijfsnaam: 'Bakker Zorg & Welzijn',
    bigNummer: '39003456703',
    kvkNummer: '65432109',
    status: 'ACTIEF',
    eigenTarief: 41,
    functie: 'Helpende niveau 2',
    email: 'm.bakker@zzpzorg.nl',
    website: 'https://bakkerzorgenwelzijn.nl',
    linkedinUrl: 'https://linkedin.com/in/miriam-bakker-zorg',
  },
  {
    id: 'czo-4',
    naam: 'Ahmed Khalil',
    bedrijfsnaam: 'Khalil Verpleging',
    bigNummer: '49004567804',
    kvkNummer: '54321098',
    status: 'ACTIEF',
    eigenTarief: 63,
    functie: 'Verpleegkundige niveau 5',
    email: 'a.khalil@zzpzorg.nl',
    website: 'https://khalilverpleging.nl',
    linkedinUrl: 'https://linkedin.com/in/ahmed-khalil-verpleging',
  },
  {
    id: 'czo-5',
    naam: 'Sandra Hoek',
    bedrijfsnaam: 'Hoek Zorgdiensten',
    bigNummer: '59005678905',
    kvkNummer: '32109876',
    status: 'ACTIEF',
    eigenTarief: 45,
    functie: 'Verzorgende IG niveau 3',
    email: 's.hoek@zzpzorg.nl',
    website: 'https://hoekzorgdiensten.nl',
    linkedinUrl: 'https://linkedin.com/in/sandra-hoek-zorg',
  },
  {
    id: 'czo-6',
    naam: 'Peter Smits',
    bedrijfsnaam: 'Smits Zorg & Welzijn',
    bigNummer: '69006789006',
    kvkNummer: '43210987',
    status: 'ACTIEF',
    eigenTarief: 47,
    functie: 'Verzorgende IG niveau 3',
    email: 'p.smits@zzpzorg.nl',
    website: 'https://smitszorgwelzijn.nl',
    linkedinUrl: 'https://linkedin.com/in/peter-smits-zorg',
  },
]

// ─── Opdrachten ─────────────────────────────────────────────────────────────
// Demo: alle lopende opdrachten blijven onder de drempel van 8 weken, zodat de demo groen (Veilig) toont.
// 2 CZOs hebben ook opdrachten bij de andere instelling (czo-1, czo-4)

// Datums worden bij elke aanvraag opnieuw berekend ten opzichte van vandaag,
// zodat de demo niet 'veroudert' zolang de server draait (anders lopen alle
// demo-opdrachten na een paar weken over de drempel en kleurt de demo rood).
const datumRelatiefAan = (dagOffset: number) => {
  const d = new Date()
  d.setDate(d.getDate() + dagOffset)
  return d.toISOString().split('T')[0]
}

const maakOpdrachten = (): Opdracht[] => [
  // czo-1 Fatima — GROEN: 3 opdrachtgevers, korte opdrachten
  { id: 'opd-1a', czoId: 'czo-1', zorginstellingId: LINDEN_ID, zorginstellingNaam: 'Thuiszorg De Linden B.V.', startdatum: datumRelatiefAan(-28), einddatum: datumRelatiefAan(20), afdeling: 'Wijk Oost', omschrijving: 'Persoonlijke verzorging' },
  { id: 'opd-1b', czoId: 'czo-1', zorginstellingId: ANDERE_ID, zorginstellingNaam: 'Zorggroep Noord B.V.', startdatum: datumRelatiefAan(-140), einddatum: datumRelatiefAan(-105), afdeling: 'Afdeling A', omschrijving: 'Nachtdiensten' },
  { id: 'opd-1c', czoId: 'czo-1', zorginstellingId: DERDE_ID, zorginstellingNaam: 'Stichting Zorghart', startdatum: datumRelatiefAan(-250), einddatum: datumRelatiefAan(-215), afdeling: 'Dagopvang', omschrijving: 'Begeleiding cliënten' },

  // czo-2 Jan — GROEN
  { id: 'opd-2a', czoId: 'czo-2', zorginstellingId: LINDEN_ID, zorginstellingNaam: 'Thuiszorg De Linden B.V.', startdatum: datumRelatiefAan(-24), einddatum: datumRelatiefAan(26), afdeling: 'Wijk West', omschrijving: 'Persoonlijke verzorging' },
  { id: 'opd-2b', czoId: 'czo-2', zorginstellingId: ANDERE_ID, zorginstellingNaam: 'Zorggroep Noord B.V.', startdatum: datumRelatiefAan(-150), einddatum: datumRelatiefAan(-120), afdeling: 'Afdeling C', omschrijving: 'Verzorging' },
  { id: 'opd-2c', czoId: 'czo-2', zorginstellingId: DERDE_ID, zorginstellingNaam: 'Stichting Zorghart', startdatum: datumRelatiefAan(-260), einddatum: datumRelatiefAan(-230), afdeling: 'Dagbesteding', omschrijving: 'Begeleiding' },

  // czo-3 Miriam Bakker — ROOD: lopende opdracht > 8 weken (roostervervanging overschreden)
  { id: 'opd-3a', czoId: 'czo-3', zorginstellingId: LINDEN_ID, zorginstellingNaam: 'Thuiszorg De Linden B.V.', startdatum: datumRelatiefAan(-30), einddatum: datumRelatiefAan(20), afdeling: 'Afdeling B - Dementie', omschrijving: 'Dagactiviteiten begeleiding' },
  { id: 'opd-3b', czoId: 'czo-3', zorginstellingId: ANDERE_ID, zorginstellingNaam: 'Zorggroep Noord B.V.', startdatum: datumRelatiefAan(-170), einddatum: datumRelatiefAan(-140), afdeling: 'Afdeling A', omschrijving: 'Persoonlijke verzorging' },
  { id: 'opd-3c', czoId: 'czo-3', zorginstellingId: DERDE_ID, zorginstellingNaam: 'Stichting Zorghart', startdatum: datumRelatiefAan(-300), einddatum: datumRelatiefAan(-270), afdeling: 'Dagopvang', omschrijving: 'Begeleiding' },

  // czo-4 Ahmed — GROEN
  { id: 'opd-4a', czoId: 'czo-4', zorginstellingId: LINDEN_ID, zorginstellingNaam: 'Thuiszorg De Linden B.V.', startdatum: datumRelatiefAan(-20), einddatum: datumRelatiefAan(30), afdeling: 'Wijk Centrum', omschrijving: 'Verpleegkundige handelingen' },
  { id: 'opd-4b', czoId: 'czo-4', zorginstellingId: ANDERE_ID, zorginstellingNaam: 'Zorggroep Noord B.V.', startdatum: datumRelatiefAan(-120), einddatum: datumRelatiefAan(-90), afdeling: 'Revalidatie', omschrijving: 'Wondverzorging' },
  { id: 'opd-4c', czoId: 'czo-4', zorginstellingId: DERDE_ID, zorginstellingNaam: 'Stichting Zorghart', startdatum: datumRelatiefAan(-230), einddatum: datumRelatiefAan(-200), afdeling: 'Verpleegafdeling', omschrijving: 'Verpleegkundige zorg' },

  // czo-5 Sandra — GROEN
  { id: 'opd-5a', czoId: 'czo-5', zorginstellingId: LINDEN_ID, zorginstellingNaam: 'Thuiszorg De Linden B.V.', startdatum: datumRelatiefAan(-18), einddatum: datumRelatiefAan(34), afdeling: 'Wijk Zuid', omschrijving: 'Persoonlijke verzorging' },
  { id: 'opd-5b', czoId: 'czo-5', zorginstellingId: ANDERE_ID, zorginstellingNaam: 'Zorggroep Noord B.V.', startdatum: datumRelatiefAan(-160), einddatum: datumRelatiefAan(-130), afdeling: 'Afdeling B', omschrijving: 'Nachtzorg' },
  { id: 'opd-5c', czoId: 'czo-5', zorginstellingId: DERDE_ID, zorginstellingNaam: 'Stichting Zorghart', startdatum: datumRelatiefAan(-270), einddatum: datumRelatiefAan(-240), afdeling: 'Dagbesteding', omschrijving: 'Begeleiding' },

  // czo-6 Peter Smits — ORANJE: lopende opdracht nadert 8 weken
  { id: 'opd-6a', czoId: 'czo-6', zorginstellingId: LINDEN_ID, zorginstellingNaam: 'Thuiszorg De Linden B.V.', startdatum: datumRelatiefAan(-26), einddatum: datumRelatiefAan(26), afdeling: 'Wijk Noord', omschrijving: 'Avondzorg' },
  { id: 'opd-6b', czoId: 'czo-6', zorginstellingId: ANDERE_ID, zorginstellingNaam: 'Zorggroep Noord B.V.', startdatum: datumRelatiefAan(-180), einddatum: datumRelatiefAan(-150), afdeling: 'Afdeling C', omschrijving: 'Persoonlijke verzorging' },
  { id: 'opd-6c', czoId: 'czo-6', zorginstellingId: DERDE_ID, zorginstellingNaam: 'Stichting Zorghart', startdatum: datumRelatiefAan(-320), einddatum: datumRelatiefAan(-290), afdeling: 'Dagopvang', omschrijving: 'Begeleiding' },
]

// ─── Documenten ──────────────────────────────────────────────────────────────

const docUrl = (id: string) => `/api/documenten/${id}`

const documenten: Document[] = [
  // czo-1: volledig dossier
  { id: 'd1-1', czoId: 'czo-1', type: 'DIPLOMA', status: 'GELDIG', omschrijving: 'MBO Verpleegkunde niveau 3', afgiftedatum: '2018-06-15', vervaldatum: null, bestandsverwijzing: docUrl('d1-1') },
  { id: 'd1-2', czoId: 'czo-1', type: 'BIG', status: 'GELDIG', omschrijving: 'BIG-registratie verpleegkundige', afgiftedatum: '2022-03-01', vervaldatum: '2030-03-01', bestandsverwijzing: docUrl('d1-2') },
  { id: 'd1-3', czoId: 'czo-1', type: 'VOG', status: 'GELDIG', omschrijving: 'VOG screeningsprofiel Zorg', afgiftedatum: '2024-01-10', vervaldatum: '2029-01-10', bestandsverwijzing: docUrl('d1-3') },
  { id: 'd1-4', czoId: 'czo-1', type: 'BAV', status: 'GELDIG', omschrijving: 'Aanwezig', afgiftedatum: '2024-01-01', vervaldatum: '2028-01-01', bestandsverwijzing: docUrl('d1-4') },
  { id: 'd1-6', czoId: 'czo-1', type: 'WKKGZ', status: 'GELDIG', omschrijving: 'Klachtenportaal Zorg', afgiftedatum: '2023-06-01', vervaldatum: null, bestandsverwijzing: docUrl('d1-6') },
  { id: 'd1-7', czoId: 'czo-1', type: 'KVK', status: 'GELDIG', omschrijving: 'KvK-uittreksel', afgiftedatum: '2024-05-01', vervaldatum: null, bestandsverwijzing: docUrl('d1-7') },
  { id: 'd1-8', czoId: 'czo-1', type: 'SCHOLING', status: 'GELDIG', omschrijving: 'BHV-certificaat', afgiftedatum: '2024-03-15', vervaldatum: '2029-03-15', bestandsverwijzing: docUrl('d1-8') },

  // czo-2: volledig dossier
  { id: 'd2-1', czoId: 'czo-2', type: 'DIPLOMA', status: 'GELDIG', omschrijving: 'MBO Verzorgende IG niveau 3', afgiftedatum: '2015-06-20', bestandsverwijzing: docUrl('d2-1') },
  { id: 'd2-2', czoId: 'czo-2', type: 'BIG', status: 'GELDIG', omschrijving: 'BIG-registratie', afgiftedatum: '2021-09-01', vervaldatum: '2029-09-01', bestandsverwijzing: docUrl('d2-2') },
  { id: 'd2-3', czoId: 'czo-2', type: 'VOG', status: 'GELDIG', omschrijving: 'VOG screeningsprofiel Zorg', afgiftedatum: '2023-11-01', vervaldatum: '2028-11-01', bestandsverwijzing: docUrl('d2-3') },
  { id: 'd2-4', czoId: 'czo-2', type: 'BAV', status: 'GELDIG', omschrijving: 'Centraal Beheer', afgiftedatum: '2024-01-01', vervaldatum: '2028-01-01', bestandsverwijzing: docUrl('d2-4') },
  { id: 'd2-6', czoId: 'czo-2', type: 'WKKGZ', status: 'GELDIG', omschrijving: 'SKJ', afgiftedatum: '2023-01-01', bestandsverwijzing: docUrl('d2-6') },
  { id: 'd2-7', czoId: 'czo-2', type: 'KVK', status: 'GELDIG', omschrijving: 'KvK-uittreksel', afgiftedatum: '2024-04-01', bestandsverwijzing: docUrl('d2-7') },
  { id: 'd2-8', czoId: 'czo-2', type: 'SCHOLING', status: 'GELDIG', omschrijving: 'Medicatieveiligheid', afgiftedatum: '2024-02-10', vervaldatum: '2029-02-10', bestandsverwijzing: docUrl('d2-8') },

  // czo-3: bijna volledig maar BAV verloopt binnenkort (AANDACHT) — BAV bewust zonder upload om fallback te tonen
  { id: 'd3-1', czoId: 'czo-3', type: 'DIPLOMA', status: 'GELDIG', omschrijving: 'Helpende Welzijn niveau 2', afgiftedatum: '2019-06-15', bestandsverwijzing: docUrl('d3-1') },
  { id: 'd3-2', czoId: 'czo-3', type: 'BIG', status: 'GELDIG', omschrijving: 'BIG-registratie', afgiftedatum: '2020-06-01', vervaldatum: '2028-06-01', bestandsverwijzing: docUrl('d3-2') },
  { id: 'd3-3', czoId: 'czo-3', type: 'VOG', status: 'GELDIG', omschrijving: 'VOG screeningsprofiel Zorg', afgiftedatum: '2024-02-01', vervaldatum: '2029-02-01', bestandsverwijzing: docUrl('d3-3') },
  { id: 'd3-4', czoId: 'czo-3', type: 'BAV', status: 'GELDIG', omschrijving: 'Aanwezig', afgiftedatum: '2023-07-01', vervaldatum: '2028-07-15', bestandsverwijzing: docUrl('d3-4') },
  { id: 'd3-6', czoId: 'czo-3', type: 'WKKGZ', status: 'GELDIG', omschrijving: 'Klachtenportaal Zorg', afgiftedatum: '2023-01-01', bestandsverwijzing: docUrl('d3-6') },
  { id: 'd3-7', czoId: 'czo-3', type: 'KVK', status: 'GELDIG', omschrijving: 'KvK-uittreksel', afgiftedatum: '2024-03-01', bestandsverwijzing: docUrl('d3-7') },
  { id: 'd3-8', czoId: 'czo-3', type: 'SCHOLING', status: 'GELDIG', omschrijving: 'Hygiëne en infectiepreventie', afgiftedatum: '2024-01-15', vervaldatum: '2029-01-15', bestandsverwijzing: docUrl('d3-8') },

  // czo-4: volledig dossier (verpleegkundige niveau 5)
  { id: 'd4-1', czoId: 'czo-4', type: 'DIPLOMA', status: 'GELDIG', omschrijving: 'HBO Verpleegkunde niveau 5', afgiftedatum: '2016-06-30', bestandsverwijzing: docUrl('d4-1') },
  { id: 'd4-2', czoId: 'czo-4', type: 'BIG', status: 'GELDIG', omschrijving: 'BIG-registratie verpleegkundige', afgiftedatum: '2022-01-01', vervaldatum: '2030-01-01', bestandsverwijzing: docUrl('d4-2') },
  { id: 'd4-3', czoId: 'czo-4', type: 'VOG', status: 'GELDIG', omschrijving: 'VOG screeningsprofiel Zorg', afgiftedatum: '2024-03-01', vervaldatum: '2029-03-01', bestandsverwijzing: docUrl('d4-3') },
  { id: 'd4-4', czoId: 'czo-4', type: 'BAV', status: 'GELDIG', omschrijving: 'Aanwezig', afgiftedatum: '2024-01-01', vervaldatum: '2028-01-01', bestandsverwijzing: docUrl('d4-4') },
  { id: 'd4-6', czoId: 'czo-4', type: 'WKKGZ', status: 'GELDIG', omschrijving: 'Geschilleninstantie Zorg', afgiftedatum: '2023-06-01', bestandsverwijzing: docUrl('d4-6') },
  { id: 'd4-7', czoId: 'czo-4', type: 'KVK', status: 'GELDIG', omschrijving: 'KvK-uittreksel', afgiftedatum: '2024-05-01', bestandsverwijzing: docUrl('d4-7') },
  { id: 'd4-8', czoId: 'czo-4', type: 'SCHOLING', status: 'GELDIG', omschrijving: 'Wondverzorging gevorderd', afgiftedatum: '2024-04-01', vervaldatum: '2029-04-01', bestandsverwijzing: docUrl('d4-8') },

  // czo-5: volledig dossier
  { id: 'd5-1', czoId: 'czo-5', type: 'DIPLOMA', status: 'GELDIG', omschrijving: 'MBO Verzorgende IG niveau 3', afgiftedatum: '2017-06-15', bestandsverwijzing: docUrl('d5-1') },
  { id: 'd5-2', czoId: 'czo-5', type: 'BIG', status: 'GELDIG', omschrijving: 'BIG-registratie', afgiftedatum: '2021-05-01', vervaldatum: '2029-05-01', bestandsverwijzing: docUrl('d5-2') },
  { id: 'd5-3', czoId: 'czo-5', type: 'VOG', status: 'GELDIG', omschrijving: 'VOG screeningsprofiel Zorg', afgiftedatum: '2024-01-01', vervaldatum: '2029-01-01', bestandsverwijzing: docUrl('d5-3') },
  { id: 'd5-4', czoId: 'czo-5', type: 'BAV', status: 'GELDIG', omschrijving: 'Aanwezig', afgiftedatum: '2024-01-01', vervaldatum: '2028-01-01', bestandsverwijzing: docUrl('d5-4') },
  { id: 'd5-6', czoId: 'czo-5', type: 'WKKGZ', status: 'GELDIG', omschrijving: 'Klachtenportaal Zorg', afgiftedatum: '2023-01-01', bestandsverwijzing: docUrl('d5-6') },
  { id: 'd5-7', czoId: 'czo-5', type: 'KVK', status: 'GELDIG', omschrijving: 'KvK-uittreksel', afgiftedatum: '2024-06-01', bestandsverwijzing: docUrl('d5-7') },

  // czo-6: volledig dossier
  { id: 'd6-1', czoId: 'czo-6', type: 'DIPLOMA', status: 'GELDIG', omschrijving: 'MBO Verzorgende IG niveau 3', afgiftedatum: '2014-06-15', bestandsverwijzing: docUrl('d6-1') },
  { id: 'd6-2', czoId: 'czo-6', type: 'BIG', status: 'GELDIG', omschrijving: 'BIG-registratie', afgiftedatum: '2020-08-01', vervaldatum: '2028-08-01', bestandsverwijzing: docUrl('d6-2') },
  { id: 'd6-3', czoId: 'czo-6', type: 'VOG', status: 'GELDIG', omschrijving: 'VOG screeningsprofiel Zorg', afgiftedatum: '2023-09-01', vervaldatum: '2028-09-01', bestandsverwijzing: docUrl('d6-3') },
  { id: 'd6-4', czoId: 'czo-6', type: 'BAV', status: 'GELDIG', omschrijving: 'Aanwezig', afgiftedatum: '2024-01-01', vervaldatum: '2028-01-01', bestandsverwijzing: docUrl('d6-4') },
  { id: 'd6-6', czoId: 'czo-6', type: 'WKKGZ', status: 'GELDIG', omschrijving: 'Klachtenportaal Zorg', afgiftedatum: '2023-01-01', bestandsverwijzing: docUrl('d6-6') },
  { id: 'd6-7', czoId: 'czo-6', type: 'KVK', status: 'GELDIG', omschrijving: 'KvK-uittreksel', afgiftedatum: '2024-02-01', bestandsverwijzing: docUrl('d6-7') },
  { id: 'd6-8', czoId: 'czo-6', type: 'SCHOLING', status: 'GELDIG', omschrijving: 'Valpreventie', afgiftedatum: '2024-01-10', vervaldatum: '2029-01-10', bestandsverwijzing: docUrl('d6-8') },
]

// Kwartaalaudits: de twee afgeronde kwartalen vóór het lopende kwartaal, ondertekend.
function vorigKwartaal(stappen: number) {
  const d = new Date()
  let q = Math.floor(d.getMonth() / 3) + 1
  let jaar = d.getFullYear()
  for (let i = 0; i < stappen; i++) { q -= 1; if (q === 0) { q = 4; jaar -= 1 } }
  const ondertekend = new Date(jaar, q * 3, 5) // vijfde dag na afloop van het kwartaal
  return { label: `Q${q}/${jaar}`, datum: ondertekend.toISOString().split('T')[0] }
}

const maakKwartaalaudits = (): Kwartaalaudit[] => {
  const k1 = vorigKwartaal(1)
  const k2 = vorigKwartaal(2)
  return [
    { id: 'audit-1', zorginstellingId: LINDEN_ID, kwartaal: k1.label, status: 'GETEKEND', datum: k1.datum, notities: 'Akkoord bevonden' },
    { id: 'audit-2', zorginstellingId: LINDEN_ID, kwartaal: k2.label, status: 'GETEKEND', datum: k2.datum, notities: 'Akkoord bevonden' },
  ]
}

// Toegangslogs (beginnen leeg, worden aangevuld bij gebruik)
let toegangslogs: Toegangslog[] = []
let logTeller = 0

// ─── Helper ─────────────────────────────────────────────────────────────────

function opdrachtgeversCountVoorCZO(czoId: string): number {
  const eenJaarGeleden = new Date()
  eenJaarGeleden.setFullYear(eenJaarGeleden.getFullYear() - 1)
  const uniek = new Set(
    maakOpdrachten()
      .filter((o) => o.czoId === czoId && new Date(o.startdatum) >= eenJaarGeleden)
      .map((o) => o.zorginstellingId)
  )
  return uniek.size
}

// ─── Mock-adapter implementatie ──────────────────────────────────────────────

export const mockAdapter: ApmAdapter = {
  async getZorginstelling(id) {
    return zorginstellingen.find((z) => z.id === id) ?? null
  },

  async getAlleZorginstellingen() {
    return zorginstellingen
  },

  async getCZO(id) {
    return czos.find((c) => c.id === id) ?? null
  },

  async getCZOsVoorInstelling(zorginstellingId) {
    const czoIds = new Set(
      maakOpdrachten()
        .filter((o) => o.zorginstellingId === zorginstellingId)
        .map((o) => o.czoId)
    )
    return czos.filter((c) => czoIds.has(c.id))
  },

  async getAlleCZOs() {
    return czos
  },

  async getOpdrachtenVoorCZO(czoId) {
    return maakOpdrachten().filter((o) => o.czoId === czoId)
  },

  async getOpdrachtenVoorInstelling(zorginstellingId) {
    return maakOpdrachten().filter((o) => o.zorginstellingId === zorginstellingId)
  },

  async getOpdrachtenVoorCZOEnInstelling(czoId, zorginstellingId) {
    return maakOpdrachten().filter(
      (o) => o.czoId === czoId && o.zorginstellingId === zorginstellingId
    )
  },

  async getDocumentenVoorCZO(czoId) {
    return documenten.filter((d) => d.czoId === czoId)
  },

  async getKwartaalauditsVoorInstelling(zorginstellingId) {
    return maakKwartaalaudits().filter((a) => a.zorginstellingId === zorginstellingId)
  },

  async getOpdrachtgeversCountVoorCZO(czoId) {
    return opdrachtgeversCountVoorCZO(czoId)
  },

  async registreerToegang(log) {
    logTeller++
    toegangslogs.unshift({
      ...log,
      id: `log-${logTeller}`,
      tijdstip: new Date().toISOString(),
    })
  },

  async getToegangslogsVoorBeheerder(limit = 100) {
    return toegangslogs.slice(0, limit)
  },

  async getToegangslogsVoorInstelling(zorginstellingId) {
    return toegangslogs.filter(
      (l) => l.doelType === 'INSTELLING' && l.doelId === zorginstellingId
    )
  },
}
