let started = false;
const welcome = document.getElementById("welcome");
const celebration = document.getElementById("celebration");
const button = document.getElementById("celebrateBtn");
button.addEventListener("click", startCelebration);
function startCelebration() {
     if (started) return;
       started = true;
welcome.classList.add("hide");
setTimeout(() => {
   celebration.classList.add("active");
     beginFireworks();
    }, 650);
}

function createStars() {

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("div");

        star.className = "star";
        star.innerHTML = "✦";

        star.style.left = Math.random() * 100 + "vw";

        star.style.fontSize =
            (8 + Math.random() * 18) + "px";

        star.style.animationDuration =
            (4 + Math.random() * 7) + "s";

        star.style.animationDelay =
            Math.random() * 6 + "s";

        document.body.appendChild(star);

    }

}

createStars();

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let particles = [];
let rockets = [];

const colors = [
    "#FFD700",
    "#FF4500",
    "#FFFFFF",
    "#FF00AA",
    "#00FFFF",
    "#9B59FF",
    "#FF9900"
];

function resizeCanvas() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function explode(x, y) {

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    const total = 100 + Math.floor(Math.random() * 70);

    for (let i = 0; i < total; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 7 + 1.5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 90 + Math.random() * 35,
            maxLife: 125,

            color: color,

            size: Math.random() * 3 + 1

        });

    }

}

function launchRocket() {

    rockets.push({

        x: Math.random() * innerWidth,

        y: innerHeight + 10,

        targetY: innerHeight *
            (0.15 + Math.random() * 0.45),

        speed: 7 + Math.random() * 5,

        color:
            colors[Math.floor(Math.random() * colors.length)]

    });

}

function animate() {

    ctx.clearRect(0, 0, innerWidth, innerHeight);

    rockets.forEach((r, i) => {

        r.y -= r.speed;

        ctx.fillStyle = r.color;

        ctx.beginPath();

        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);

        ctx.fill();

        if (r.y <= r.targetY) {

            explode(r.x, r.y);

            rockets.splice(i, 1);

        }

    });

    particles.forEach((p, i) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= 0.985;
        p.vy *= 0.985;

        p.vy += 0.025;

        p.life--;

        ctx.globalAlpha = Math.max(
            0,
            p.life / p.maxLife
        );

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (p.life <= 0) {

            particles.splice(i, 1);

        }

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);

}

animate();

function beginFireworks() {

    /* Initial celebration */

    for (let i = 0; i < 8; i++) {

        setTimeout(() => {

            explode(
                Math.random() * innerWidth,
                Math.random() * innerHeight * 0.65
            );

        }, i * 250);

    }


    /* Continuous fireworks */

    setInterval(() => {

        launchRocket();

        if (Math.random() > 0.45) {

            launchRocket();

        }

    }, 450);

}

document.addEventListener("pointerdown", (e) => {

    if (!started) return;

    explode(e.clientX, e.clientY);

});

document.addEventListener("contextmenu", e => {

    e.preventDefault();

});
