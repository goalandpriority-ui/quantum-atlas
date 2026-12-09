// New dictionary terms (dictionary to 400; the list and batch status are in docs/DICTIONARY_400.md).
// Each file exports one complete DictionaryTerm. Add the import and one entry in the array below.
import type { DictionaryTerm } from "../dictionary";

// Batch 14: maths foundations
import { complexNumber } from "./complexNumber";
import { innerProduct } from "./innerProduct";
import { outerProduct } from "./outerProduct";
import { orthonormalBasis } from "./orthonormalBasis";
import { computationalBasis } from "./computationalBasis";
import { hermitianOperator } from "./hermitianOperator";
import { projector } from "./projector";
import { commutator } from "./commutator";
import { spectralTheorem } from "./spectralTheorem";
import { matrixExponential } from "./matrixExponential";

export const addedTerms: DictionaryTerm[] = [
  complexNumber, innerProduct, outerProduct, orthonormalBasis, computationalBasis,
  hermitianOperator, projector, commutator, spectralTheorem, matrixExponential,
];
