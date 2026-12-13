import React, { useMemo } from 'react';
import { Particles, ParticlesProvider } from '@tsparticles/react';
import type { ISourceOptions } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import { useIsCompact } from '../../lib/hooks';

const init = async (engine: Parameters<typeof loadSlim>[0]) => {
  await loadSlim(engine);
};

/**
 * Interactive particle network. Lazy-loaded from App so it never blocks first
 * paint. Desktop: grab lines + gentle repulse on hover, push on click.
 * Touch devices: fewer, slower particles and no pointer interactivity.
 */
const ParticleBackground: React.FC = () => {
  const compact = useIsCompact();

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: compact ? 45 : 60,
      detectRetina: true,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      particles: {
        number: { value: compact ? 26 : 70 },
        color: { value: ['#ffffff', '#d4d4d4', '#9a9a9a'] },
        opacity: { value: { min: 0.35, max: 0.9 } },
        size: { value: { min: 1, max: 2.8 } },
        shadow: { enable: !compact, blur: 8, color: { value: '#ffffff' } },
        links: {
          enable: true,
          distance: compact ? 110 : 140,
          color: '#8a8a8a',
          opacity: 0.22,
          width: 1,
        },
        move: {
          enable: true,
          speed: compact ? 0.35 : 0.6,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
      },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: { enable: !compact, mode: ['grab', 'bubble'] },
          onClick: { enable: !compact, mode: 'push' },
          resize: { enable: true },
        },
        modes: {
          grab: { distance: 170, links: { opacity: 0.5, color: '#ffffff' } },
          bubble: { distance: 140, size: 3.2, duration: 2, opacity: 0.9 },
          push: { quantity: 3 },
        },
      },
    }),
    [compact],
  );

  return (
    <ParticlesProvider init={init}>
      <Particles id="bg-particles" options={options} className="fixed inset-0 -z-[5] pointer-events-none" />
    </ParticlesProvider>
  );
};

export default ParticleBackground;
