document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('sidebar-carousel');
  if (!track) return; 

  const items = Array.from(track.children);
  if (items.length === 0) return;

  items.forEach(item => {
      const clone = item.cloneNode(true); 
      track.appendChild(clone);
  });

  const itemHeight = items[0].offsetHeight + parseInt(getComputedStyle(items[0]).marginBottom);
  const originalItemsCount = items.length;
  let currentIndex = 0;

  /**
  * Función para desplazar el carrusel y simular el bucle infinito.
  */
  function slide() {
    currentIndex++;
      const translateY = -currentIndex * itemHeight;
      track.style.transform = `translateY(${translateY}px)`;
      if (currentIndex >= originalItemsCount) {
          setTimeout(() => {
            track.style.transition = 'none';
            track.style.transform = 'translateY(0)'; 
            currentIndex = 0;

            track.offsetHeight; 
            track.style.transition = 'transform 0.5s ease-in-out';
          }, 500); // 500ms
        }
    }
    // deslizar cada 4 segundos
    setInterval(slide, 4000); 
});

/***Lógica para el Menú Hamburger***/
const menuToggle = document.getElementById('menu-toggle');
const mainNavbar = document.getElementById('main-navbar');
  if (menuToggle && mainNavbar) {
      menuToggle.addEventListener('click', () => {
          mainNavbar.classList.toggle('open');
          const isMenuOpen = mainNavbar.classList.contains('open');
          menuToggle.setAttribute('aria-expanded', isMenuOpen);
          document.body.style.overflow = isMenuOpen ? 'hidden' : '';
      });
        
      // Cierra el menú si se hace clic en un enlace (para mejor UX)
      mainNavbar.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => {
              mainNavbar.classList.remove('open');
              document.body.style.overflow = '';
              menuToggle.setAttribute('aria-expanded', 'false');
          });
      });
  }

/** Logica de Estrellas Fondo */
function generateStarShadows(count, blur = 0) {
    const shadows = [];
    for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * window.innerWidth * 2); // más allá del viewport
        const y = Math.floor(Math.random() * window.innerHeight * 2);
        shadows.push(`${x}px ${y}px #FFFFFF`);
    }
    return shadows.join(', ');
}

function applyStarfieldCSS(smallCount = 30, mediumCount = 20, largeCount = 10) {
    const style = document.createElement('style');
    style.innerHTML = `
        .starfield {
            width: 3px;
            height: 3px;
            background: transparent;
            position: fixed;
            top: 0;
            left: 0;
            z-index: -1;
            box-shadow: ${generateStarShadows(smallCount)};
            animation: blink 1.5s infinite alternate;
        }
        .starfield::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: ${generateStarShadows(mediumCount)};
            animation: blink 2.5s infinite alternate;
            filter: blur(0.5px);
        }
        .starfield::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: ${generateStarShadows(largeCount)};
            animation: blink 3s 1s infinite alternate;
            filter: blur(1px);
        }
          @keyframes blink {
              0% {
                  opacity: 0.8;
              }
              50% {
                  opacity: 0.3;
              }
              100% {
                  opacity: 0.8;
              }
          }
          .manifiesto-section {
              position: relative; 
          }
    `;
    document.head.appendChild(style);
}

applyStarfieldCSS(70, 50, 35); //ajustar los números aquí

function initializeFloatingCreatures() {
    const stage = document.querySelector('.floating-creatures');
    if (!stage) return;

    const links = Array.from(stage.querySelectorAll('.floating-creature'));
    const startPoints = [
        [0.06, 0.18], [0.82, 0.12], [0.42, 0.37],
        [0.68, 0.55], [0.14, 0.76], [0.86, 0.82]
    ];
    const velocities = [
        [82, 61], [-73, 68], [91, -58],
        [-78, -63], [64, 75], [-69, 56]
    ];
    const states = links.map((node, index) => {
        const width = node.offsetWidth;
        const height = node.offsetHeight;
        const maxX = Math.max(0, stage.clientWidth - width);
        const maxY = Math.max(0, stage.clientHeight - height);

        return {
            node,
            width,
            height,
            x: startPoints[index][0] * maxX,
            y: startPoints[index][1] * maxY,
            velocityX: velocities[index][0],
            velocityY: velocities[index][1],
            pointerInside: false,
            pointerDown: false,
            focused: false
        };
    });

    states.forEach(state => {
        state.node.addEventListener('pointerenter', () => {
            state.pointerInside = true;
        });
        state.node.addEventListener('pointerleave', () => {
            state.pointerInside = false;
        });
        state.node.addEventListener('pointerdown', () => {
            state.pointerDown = true;
        });
        state.node.addEventListener('pointerup', () => {
            state.pointerDown = false;
        });
        state.node.addEventListener('pointercancel', () => {
            state.pointerDown = false;
        });
        state.node.addEventListener('focus', () => {
            state.focused = true;
        });
        state.node.addEventListener('blur', () => {
            state.focused = false;
        });
    });

    function render(state) {
        state.node.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
    }

    states.forEach(render);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let previousFrame = 0;
    function animate(timestamp) {
        const elapsed = previousFrame
            ? Math.min((timestamp - previousFrame) / 1000, 0.05)
            : 0;
        previousFrame = timestamp;

        states.forEach(state => {
            if (state.pointerInside || state.pointerDown || state.focused) return;

            const maxX = Math.max(0, stage.clientWidth - state.width);
            const maxY = Math.max(0, stage.clientHeight - state.height);
            state.x += state.velocityX * elapsed;
            state.y += state.velocityY * elapsed;

            if (state.x <= 0 || state.x >= maxX) {
                state.x = Math.min(maxX, Math.max(0, state.x));
                state.velocityX *= -1;
            }
            if (state.y <= 0 || state.y >= maxY) {
                state.y = Math.min(maxY, Math.max(0, state.y));
                state.velocityY *= -1;
            }

            render(state);
        });

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        states.forEach(state => {
            state.width = state.node.offsetWidth;
            state.height = state.node.offsetHeight;
            state.x = Math.min(state.x, Math.max(0, stage.clientWidth - state.width));
            state.y = Math.min(state.y, Math.max(0, stage.clientHeight - state.height));
            render(state);
        });
    });

    requestAnimationFrame(animate);
}

if (document.readyState === 'complete') {
    initializeFloatingCreatures();
} else {
    window.addEventListener('load', initializeFloatingCreatures, { once: true });
}

const creatureNavigation = document.querySelector('.floating-creatures');
if (creatureNavigation) {
    let highlightTimeout;
    let highlightedProject;

    creatureNavigation.addEventListener('click', event => {
        const link = event.target.closest('.floating-creature');
        if (!link) return;

        const targetId = link.getAttribute('href');
        const project = targetId && targetId.charAt(0) === '#'
            ? document.getElementById(targetId.slice(1))
            : null;
        if (!project || !project.classList.contains('article-card')) return;

        window.clearTimeout(highlightTimeout);
        if (highlightedProject) highlightedProject.classList.remove('project-highlight');
        project.classList.remove('project-highlight');
        void project.offsetWidth;
        project.classList.add('project-highlight');
        highlightedProject = project;

        highlightTimeout = window.setTimeout(() => {
            project.classList.remove('project-highlight');
            highlightedProject = null;
        }, 1000);
    });
}