// src/pages/Approach.tsx
import { ClosingStatement, Gains, Inclusive } from '../components/sections/ApproachClose';
import ApproachFramework from '../components/sections/ApproachFramework';
import ApproachHero from '../components/sections/ApproachHero';
import ApproachIntro from '../components/sections/ApproachIntro';
import { Guidance, HowWeWork, Parents } from '../components/sections/ApproachWork';
import CtaBand from '../components/sections/CtaBand';
import ImageFeature from '../components/sections/ImageFeature';
import { approach } from '../content/approach';
import { featureImages } from '../content/imagery';
import { usePageMeta } from '../lib/usePageMeta';

export default function Approach() {
  usePageMeta('Our Approach', approach.highlight);

  return (
    // Cards enter from the sides; clip so the animation never creates a sideways scrollbar on phones.
    <div className="overflow-x-clip">
      <ApproachHero />
      <ApproachIntro />
      <ApproachFramework />
      <ImageFeature {...featureImages.approach} framed />
      <HowWeWork />
      <Guidance />
      <Parents />
      <Inclusive />
      <Gains />
      <ClosingStatement />
      <CtaBand />
    </div>
  );
}