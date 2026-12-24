/** Slots must match `pageSlots` in the website's map-content.ts. */
export const mediaSlots = [
  { value: 'home.hero', title: 'Home: top banner (tall photo, or short silent video)' },
  { value: 'home.about', title: 'Home: About GINTAURA (wide photo)' },
  { value: 'home.farmVideo', title: 'Home: farm video (widescreen)' },
  { value: 'story.beginning', title: 'Our Story: The beginning (wide photo)' },
  { value: 'story.farm', title: 'Our Story: The farm (wide photo)' },
  { value: 'farm.introduction', title: 'Our Farm: Introduction (wide photo)' },
  { value: 'farm.cultivation', title: 'Our Farm: Malunggay (wide photo)' },
  { value: 'farm.gallery', title: 'Our Farm: Gallery (wide photos, several)' },
  { value: 'farm.video', title: 'Our Farm: Farm video (widescreen)' },
]

const blocked =
  /\bfda[\s-]+approved\b|\bcertified[\s-]+organic\b|\bchemical[\s-]+free\b|\bclinically[\s-]+(proven|tested)\b/i

const medical =
  /\b(cur(e|es|ed|ing)|treat(s|ed|ing|ment|ments)?|heal(s|ed|ing)?|prevent(s|ed|ing|ion)?|therap(y|ies|eutic)|diseases?|diabet(es|ic)|cancer|hypertension|cholesterol|immunity|gamot|lunas|nakakagaling|nagpapagaling)\b/i

/** Wording that may not be published at all. Returns the phrase found. */
export function findBlockedClaim(text: string): string | null {
  return blocked.exec(text)?.[0] ?? null
}

/** Wording that sounds medical and needs a second look. */
export function findMedicalWord(text: string): string | null {
  return medical.exec(text)?.[0] ?? null
}
