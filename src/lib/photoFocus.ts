/**
 * Welk deel van een bijgesneden foto in beeld blijft. Mensen staan altijd met hun hele hoofd in beeld:
 * `top` = bovenkant (snijdt onderaan af), `middle` = midden, `low` = lager deel (snijdt de lucht boven het hoofd af).
 */
export type PhotoFocus = 'top' | 'middle' | 'low';
