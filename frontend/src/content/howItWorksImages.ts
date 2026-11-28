// src/content/howItWorksImages.ts

// ── Add your "How it works" photos here ──────────────────────
// One import per step. Files live in src/assets/.
import step1 from '../assets/howitworks-1.jpg'; // STEP 1 card: first item in howItWorks.steps (extras.ts)
import step2 from '../assets/howitworks-2.jpg'; // STEP 2 card: second item
import step3 from '../assets/howitworks-3.jpg'; // STEP 3 card: third item

// Same order as `howItWorks.steps`.
export const howItWorksImages: string[] = [step1, step2, step3];