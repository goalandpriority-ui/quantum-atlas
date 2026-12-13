import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";
import { cirqGuide } from "@/lib/content/frameworkGuides/cirq";
import { pennylaneGuide } from "@/lib/content/frameworkGuides/pennylane";
import { qsharpGuide } from "@/lib/content/frameworkGuides/qsharp";
import { amazonBraketGuide } from "@/lib/content/frameworkGuides/amazonBraket";
import { pytketGuide } from "@/lib/content/frameworkGuides/pytket";
import { cudaqGuide } from "@/lib/content/frameworkGuides/cudaq";
import { qiskitGuide } from "@/lib/content/frameworkGuides/qiskit";

// In-depth guides, keyed by framework slug. A framework without an entry
// shows only its summary page.
export const frameworkGuides: Record<string, FrameworkGuide> = {
  qiskit: qiskitGuide,
  cirq: cirqGuide,
  pennylane: pennylaneGuide,
  "q-sharp": qsharpGuide,
  "amazon-braket": amazonBraketGuide,
  pytket: pytketGuide,
  "cuda-q": cudaqGuide,
};
