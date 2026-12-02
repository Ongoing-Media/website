/**
 * Welk deel van een bijgesneden foto in beeld blijft. Mensen staan altijd met hun hele hoofd in beeld,
 * met een klein beetje ruimte erboven (geen half plafond):
 * `top` = helemaal de bovenkant (snijdt onderaan af),
 * `upper` = net onder de bovenkant (voor een staand portret: kleine marge boven het hoofd),
 * `middle` = midden, `low` = lager deel (snijdt de lucht boven het hoofd af).
 */
export type PhotoFocus = 'top' | 'upper' | 'middle' | 'low';
