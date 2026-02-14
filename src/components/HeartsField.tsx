interface HeartConfig {
  readonly top: string;
  readonly left: string;
  readonly scale: number;
  readonly rotationDeg: number;
  readonly animationDelaySec: number;
  readonly fontSizeRem: number;
  readonly color: string;
}

const HEARTS: readonly HeartConfig[] = [
  {
    top: '16%',
    left: '20%',
    scale: 1.3,
    rotationDeg: -18,
    animationDelaySec: 0,
    fontSizeRem: 2.4,
    color: '#ef4444',
  },
  {
    top: '22%',
    left: '70%',
    scale: 0.9,
    rotationDeg: 15,
    animationDelaySec: 0.25,
    fontSizeRem: 1.8,
    color: '#fb7185',
  },
  {
    top: '32%',
    left: '35%',
    scale: 1.6,
    rotationDeg: -30,
    animationDelaySec: 0.5,
    fontSizeRem: 2.8,
    color: '#f97316',
  },
  {
    top: '46%',
    left: '18%',
    scale: 0.75,
    rotationDeg: -8,
    animationDelaySec: 0.75,
    fontSizeRem: 1.5,
    color: '#ef4444',
  },
  {
    top: '50%',
    left: '52%',
    scale: 1.1,
    rotationDeg: 25,
    animationDelaySec: 1,
    fontSizeRem: 2.1,
    color: '#fb7185',
  },
  {
    top: '60%',
    left: '78%',
    scale: 0.8,
    rotationDeg: -22,
    animationDelaySec: 1.25,
    fontSizeRem: 1.7,
    color: '#e11d48',
  },
  {
    top: '68%',
    left: '30%',
    scale: 1.4,
    rotationDeg: 32,
    animationDelaySec: 1.5,
    fontSizeRem: 2.6,
    color: '#f97316',
  },
  {
    top: '74%',
    left: '60%',
    scale: 0.9,
    rotationDeg: -28,
    animationDelaySec: 1.75,
    fontSizeRem: 1.9,
    color: '#fb7185',
  },
  {
    top: '82%',
    left: '42%',
    scale: 0.7,
    rotationDeg: 18,
    animationDelaySec: 2,
    fontSizeRem: 1.4,
    color: '#ef4444',
  },
  {
    top: '12%',
    left: '48%',
    scale: 1.8,
    rotationDeg: -35,
    animationDelaySec: 2.25,
    fontSizeRem: 3,
    color: '#e11d48',
  },
  {
    top: '28%',
    left: '10%',
    scale: 0.65,
    rotationDeg: 10,
    animationDelaySec: 2.5,
    fontSizeRem: 1.3,
    color: '#fb7185',
  },
  {
    top: '38%',
    left: '85%',
    scale: 0.9,
    rotationDeg: -12,
    animationDelaySec: 2.75,
    fontSizeRem: 1.8,
    color: '#f97316',
  },
  {
    top: '8%',
    left: '30%',
    scale: 0.6,
    rotationDeg: 20,
    animationDelaySec: 3,
    fontSizeRem: 1.2,
    color: '#fb7185',
  },
  {
    top: '18%',
    left: '90%',
    scale: 1.1,
    rotationDeg: -26,
    animationDelaySec: 3.2,
    fontSizeRem: 2.2,
    color: '#e11d48',
  },
  {
    top: '26%',
    left: '55%',
    scale: 0.7,
    rotationDeg: 6,
    animationDelaySec: 3.4,
    fontSizeRem: 1.4,
    color: '#ef4444',
  },
  {
    top: '34%',
    left: '62%',
    scale: 1.3,
    rotationDeg: -32,
    animationDelaySec: 3.6,
    fontSizeRem: 2.5,
    color: '#f97316',
  },
  {
    top: '44%',
    left: '88%',
    scale: 0.8,
    rotationDeg: 18,
    animationDelaySec: 3.8,
    fontSizeRem: 1.6,
    color: '#fb7185',
  },
  {
    top: '56%',
    left: '8%',
    scale: 0.9,
    rotationDeg: -14,
    animationDelaySec: 4,
    fontSizeRem: 1.8,
    color: '#e11d48',
  },
  {
    top: '64%',
    left: '48%',
    scale: 1.5,
    rotationDeg: 28,
    animationDelaySec: 4.2,
    fontSizeRem: 2.9,
    color: '#ef4444',
  },
  {
    top: '72%',
    left: '18%',
    scale: 0.7,
    rotationDeg: -20,
    animationDelaySec: 4.4,
    fontSizeRem: 1.4,
    color: '#fb7185',
  },
  {
    top: '84%',
    left: '75%',
    scale: 1.2,
    rotationDeg: 12,
    animationDelaySec: 4.6,
    fontSizeRem: 2.3,
    color: '#f97316',
  },
  {
    top: '90%',
    left: '55%',
    scale: 0.6,
    rotationDeg: -8,
    animationDelaySec: 4.8,
    fontSizeRem: 1.1,
    color: '#ef4444',
  },
  {
    top: '10%',
    left: '5%',
    scale: 0.8,
    rotationDeg: -18,
    animationDelaySec: 5,
    fontSizeRem: 1.6,
    color: '#fb7185',
  },
  {
    top: '48%',
    left: '70%',
    scale: 1.7,
    rotationDeg: -24,
    animationDelaySec: 5.2,
    fontSizeRem: 3.1,
    color: '#e11d48',
  },
  {
    top: '30%',
    left: '48%',
    scale: 0.65,
    rotationDeg: 30,
    animationDelaySec: 5.4,
    fontSizeRem: 1.3,
    color: '#f97316',
  },
  {
    top: '76%',
    left: '92%',
    scale: 0.9,
    rotationDeg: -16,
    animationDelaySec: 5.6,
    fontSizeRem: 1.7,
    color: '#fb7185',
  },
];

export function HeartsField() {
  return (
    <div className="title-hearts" aria-hidden="true">
      {HEARTS.map((heart, index) => (
        <span
          key={index}
          className="title-hearts__item"
          style={{
            top: heart.top,
            left: heart.left,
            color: heart.color,
            fontSize: `${heart.fontSizeRem}rem`,
            animationDelay: `${heart.animationDelaySec}s`,
            ['--heart-transform-base' as string]: `translate(-50%, -50%) scale(${heart.scale}) rotate(${heart.rotationDeg}deg)`,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}

