/* =======================================================
    EFECTO DE EXPLOSIÓN DE COLORES (SIN CAMBIOS)
======================================================= */
const canvas = document.getElementById("colorExplosion");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resizeCanvas();
addEventListener("resize", resizeCanvas);

let particles = [];

function createExplosion() {
    for (let i = 0; i < 40; i++) {
        particles.push({
            x: innerWidth / 2,
            y: innerHeight / 2,
            size: Math.random() * 6 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`,
            dx: (Math.random() - 0.5) * 8,
            dy: (Math.random() - 0.5) * 8,
            life: 40
        });
    }
}

function animateExplosion() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        p.size *= 0.95;
        p.life--;
        if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animateExplosion);
}
animateExplosion();
setInterval(createExplosion, 900);


/* =======================================================
      CARRUSEL SUPER MEJORADO (TODO LO PEDIDO)
======================================================= */

const carousel = document.getElementById("carousel");
const images = carousel.querySelectorAll("img");

let angle = 0;
let index = 0;
const total = images.length;
const step = 360 / total;
let autoRotation;

/* ==============================================
   EFECTOS DE SONIDO
================================================ */
const ding = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-game-notification-wave-261.wav");
ding.volume = 0.7;

// Música de fondo suave
const music = new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_45cd8c4e57.mp3");
music.volume = 0.3;
music.loop = true;
music.play();

/* ==============================================
    TEXTO BAJO CADA IMAGEN
================================================ */
const labels = [
    "Fundacion Epm Integrantes Club de Prensa 1",
    "Fredy Ochoa Director 2",
    "Pachito 3",
    "Cesar 4",
    "Maria Aleandra 5",
    "Fernando 6",
    "Carlos 7",
    "Uberney 8"
];

if (!document.getElementById("imageLabel")) {
    const label = document.createElement("div");
    label.id = "imageLabel";
    label.style.color = "white";
    label.style.textAlign = "center";
    label.style.marginTop = "15px";
    label.style.fontSize = "20px";
    label.style.fontWeight = "600";
    document.querySelector(".product-card").appendChild(label);
}

/* ==============================================
    POSICIONAMIENTO Y EFECTOS VISUALES
================================================ */
function positionImages() {
    images.forEach((img, i) => {
        const rot = step * i + angle;
        img.style.transform = `
            rotateY(${rot}deg)
            translateZ(230px)
            rotateY(${-rot}deg)
            scale(0.9)
        `;
        img.style.opacity = "0.5";
        img.style.filter = "brightness(50%)";
        img.style.boxShadow = "0 0 0px rgba(255,255,255,0)";
        img.style.transition = "0.8s ease";
    });

    // Imagen activa (ZOOM + luz + enfoque)
    const active = images[index];
    active.style.transform += " scale(1.3)";
    active.style.opacity = "1";
    active.style.filter = "brightness(120%)";
    active.style.boxShadow = "0 0 50px rgba(0,255,255,0.8)";

    document.getElementById("imageLabel").innerText = labels[index];
}

/* ==============================================
   AVANCE AUTOMÁTICO CON PAUSA DE 3 SEGUNDOS
================================================ */
function rotateToNext() {
    index = (index + 1) % total;
    angle = -step * index;
    positionImages();
    ding.play();
    createExplosion();
}

function startAuto() {
    stopAuto();
    autoRotation = setInterval(rotateToNext, 3000);
}
function stopAuto() {
    clearInterval(autoRotation);
}

/* ==============================================
        ACCIÓN AL DAR CLICK (MANUAL)
================================================ */
images.forEach(img => {
    img.addEventListener("click", () => {
        stopAuto();
        rotateToNext();
        setTimeout(startAuto, 3000);
    });
});

/* ==============================================
      CONTROL CON TECLADO FLECHAS
================================================ */
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
        stopAuto();
        rotateToNext();
        setTimeout(startAuto, 3000);
    }

    if (e.key === "ArrowLeft") {
        stopAuto();
        index = (index - 1 + total) % total;
        angle = -step * index;
        positionImages();
        ding.play();
        createExplosion();
        setTimeout(startAuto, 3000);
    }
});

/* ==============================================
      CONTROL TÁCTIL PARA CELULARES
================================================ */
let startX = 0;

carousel.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

carousel.addEventListener("touchend", (e) => {
    let endX = e.changedTouches[0].clientX;
    let diff = startX - endX;

    if (Math.abs(diff) > 50) {  
        stopAuto();
        if (diff > 0) rotateToNext(); // desliza izquierda → siguiente
        else {
            index = (index - 1 + total) % total;
            angle = -step * index;
            positionImages();
        }
        setTimeout(startAuto, 3000);
    }
});

/* ==============================================
   EFECTO 3D AL PASAR EL MOUSE (PC)
================================================ */
carousel.addEventListener("mousemove", (e) => {
    const x = (e.clientX - window.innerWidth / 2) / 40;
    carousel.style.transform = `perspective(900px) rotateY(${x}deg)`;
});
carousel.addEventListener("mouseleave", () => {
    carousel.style.transform = `perspective(900px) rotateY(0deg)`;
});

/* ==============================================
            INICIO DEL SISTEMA
================================================ */
positionImages();
startAuto();
