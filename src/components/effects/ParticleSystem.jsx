import React, { useEffect, useRef } from 'react';

/**
 * Advanced Particle System Component
 * Creates multiple types of particles for immersive visual effects
 */
const ParticleSystem = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle types
    const particleTypes = {
      data: {
        color: '#00ff41',
        size: 2,
        speed: 1,
        life: 100,
        type: 'data'
      },
      energy: {
        color: '#39ff14',
        size: 3,
        speed: 2,
        life: 80,
        type: 'energy'
      },
      hologram: {
        color: '#00ffff',
        size: 1,
        speed: 0.5,
        life: 150,
        type: 'hologram'
      },
      glitch: {
        color: '#ff0040',
        size: 4,
        speed: 3,
        life: 60,
        type: 'glitch'
      }
    };

    // Particle class
    class Particle {
      constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * particleTypes[type].speed;
        this.vy = (Math.random() - 0.5) * particleTypes[type].speed;
        this.life = particleTypes[type].life;
        this.maxLife = particleTypes[type].life;
        this.size = particleTypes[type].size;
        this.color = particleTypes[type].color;
        this.alpha = 1;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        this.alpha = this.life / this.maxLife;
        this.rotation += this.rotationSpeed;

        // Bounce off edges
        if (this.x <= 0 || this.x >= canvas.width) this.vx *= -1;
        if (this.y <= 0 || this.y >= canvas.height) this.vy *= -1;

        // Add some randomness
        this.vx += (Math.random() - 0.5) * 0.1;
        this.vy += (Math.random() - 0.5) * 0.1;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        switch (this.type) {
          case 'data':
            this.drawDataParticle();
            break;
          case 'energy':
            this.drawEnergyParticle();
            break;
          case 'hologram':
            this.drawHologramParticle();
            break;
          case 'glitch':
            this.drawGlitchParticle();
            break;
        }

        ctx.restore();
      }

      drawDataParticle() {
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        
        // Add data stream effect
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.size, 0);
        ctx.lineTo(this.size, 0);
        ctx.stroke();
      }

      drawEnergyParticle() {
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Energy pulse
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawHologramParticle() {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        
        // Holographic grid
        ctx.beginPath();
        ctx.moveTo(-this.size, -this.size);
        ctx.lineTo(this.size, this.size);
        ctx.moveTo(this.size, -this.size);
        ctx.lineTo(-this.size, this.size);
        ctx.stroke();

        // Holographic circle
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawGlitchParticle() {
        ctx.fillStyle = this.color;
        
        // Glitch effect - random shape
        const shape = Math.floor(Math.random() * 3);
        switch (shape) {
          case 0:
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            break;
          case 1:
            ctx.beginPath();
            ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
            ctx.fill();
            break;
          case 2:
            ctx.beginPath();
            ctx.moveTo(0, -this.size/2);
            ctx.lineTo(this.size/2, this.size/2);
            ctx.lineTo(-this.size/2, this.size/2);
            ctx.closePath();
            ctx.fill();
            break;
        }
      }
    }

    // Create particles
    const createParticle = () => {
      const types = Object.keys(particleTypes);
      const type = types[Math.floor(Math.random() * types.length)];
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      
      particlesRef.current.push(new Particle(type, x, y));
    };

    // Spawn particles periodically
    const spawnInterval = setInterval(() => {
      if (particlesRef.current.length < 100) {
        createParticle();
      }
    }, 100);

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.update();
        particle.draw();
        return particle.life > 0;
      });

      // Create data streams
      if (Math.random() < 0.1) {
        for (let i = 0; i < 5; i++) {
          const x = Math.random() * canvas.width;
          const y = 0;
          particlesRef.current.push(new Particle('data', x, y));
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(spawnInterval);
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-system"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
};

export default ParticleSystem; 