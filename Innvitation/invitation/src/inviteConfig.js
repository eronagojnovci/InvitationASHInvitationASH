/**
 * Ndrysho vetëm këto vlera kur e ripërdor ftesën si template.
 */
export const inviteNames = {
  first: 'Adrijan',
  second: 'Shejla',
  initials: 'A & Sh',
}

/** Data, ora dhe vendi i fejesës */
export const inviteEvent = {
  /** Rreshti i vogël në krye (Ruaje datën · dita · muaji · viti) */
  heroEyebrow: 'Ruaje datën · 28 · 06 · 2026',
  /** Ditë e javës (28.06.2026 = E diel) */
  weekdayShort: 'E diel',
  monthName: 'Qershor',
  day: 28,
  year: 2026,
  time: '18:00',
  venue: 'Restaurant Freskia',
  city: 'Skenderaj',
  /** ISO me timezone ballkan (Kosovë) për numërimin mbrapsht */
  isoStart: '2026-06-28T18:00:00+02:00',
}

export const inviteMeta = {
  get title() {
    return `${inviteNames.first} & ${inviteNames.second}`
  },
  get description() {
    return `${inviteNames.first} & ${inviteNames.second} — Fejesa, 28 qershor 2026`
  },
}
