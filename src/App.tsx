import { Hero } from './components/Hero';
import { FAQ } from './components/FAQ';
import ScalingImage from './components/Hand';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f3]">
      <Hero />
      <ScalingImage />
      <FAQ />
    </div>
  );
}
