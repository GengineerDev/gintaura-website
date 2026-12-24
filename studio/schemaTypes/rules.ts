import type { StringRule, TextRule } from 'sanity'
import { findBlockedClaim, findMedicalWord } from '../constants'

type TextLikeRule = StringRule | TextRule

/** Blocks unproven claims and warns about medical wording. */
function claimChecks(rule: TextLikeRule) {
  return [
    rule.custom((value?: string) => {
      const claim = findBlockedClaim(value ?? '')
      return claim
        ? `"${claim}" cannot be published. Ask for this claim to be verified first.`
        : true
    }),
    rule
      .custom((value?: string) => {
        const word = findMedicalWord(value ?? '')
        return word
          ? `"${word}" may read as a health claim. Our products must not claim to treat or prevent illness.`
          : true
      })
      .warning(),
  ]
}

export const safeText = (rule: TextLikeRule) => claimChecks(rule)

export const requiredSafeText = (rule: TextLikeRule) => [
  rule.required().error('Please fill this in.'),
  ...claimChecks(rule),
]
