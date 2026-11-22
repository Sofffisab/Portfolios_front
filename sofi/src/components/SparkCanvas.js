import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { sparkColors } from '../theme';

const PARTICLE_COUNT = 60;

// Destellos dorados flotantes (puntitos y estrellitas de 4 puntas).
// Capa 5, canvas fijo a pantalla completa. Solo web.
export default function SparkCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = [];
    let raf;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() { this.reset(true); }

      reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
        this.size = Math.random() * 2.2 + 0.7;
        this.speedY = -(Math.random() * 0.45 + 0.12);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        this.alpha = Math.random() * 0.7 + 0.25;
        this.pulseSpeed = Math.random() * 0.025 + 0.006;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.star = Math.random() < 0.16;
        if (this.star) this.size = Math.random() * 3 + 3;
        this.currentAlpha = this.alpha;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulsePhase += this.pulseSpeed;
        this.currentAlpha = this.alpha * (0.5 + 0.5 * Math.sin(this.pulsePhase));
        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) this.reset(false);
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.currentAlpha);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = this.star ? 12 : 8;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        if (this.star) {
          const s = this.size * 2, k = this.size * 0.3;
          ctx.moveTo(this.x, this.y - s);
          ctx.quadraticCurveTo(this.x + k, this.y - k, this.x + s, this.y);
          ctx.quadraticCurveTo(this.x + k, this.y + k, this.x, this.y + s);
          ctx.quadraticCurveTo(this.x - k, this.y + k, this.x - s, this.y);
          ctx.quadraticCurveTo(this.x - k, this.y - k, this.x, this.y - s);
        } else {
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) { p.update(); p.draw(); }
      raf = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  if (Platform.OS !== 'web') return null;

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  );
}
