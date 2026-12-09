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

// Batch 15: states, entropy and channels
import { pureState } from "./pureState";
import { mixedState } from "./mixedState";
import { purity } from "./purity";
import { vonNeumannEntropy } from "./vonNeumannEntropy";
import { schmidtDecomposition } from "./schmidtDecomposition";
import { purification } from "./purification";
import { traceDistance } from "./traceDistance";
import { krausOperators } from "./krausOperators";
import { quantumChannel } from "./quantumChannel";
import { cptpMap } from "./cptpMap";

export const addedTerms: DictionaryTerm[] = [
  complexNumber, innerProduct, outerProduct, orthonormalBasis, computationalBasis,
  hermitianOperator, projector, commutator, spectralTheorem, matrixExponential,
  pureState, mixedState, purity, vonNeumannEntropy, schmidtDecomposition,
  purification, traceDistance, krausOperators, quantumChannel, cptpMap,
];
