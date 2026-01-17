const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const SEGMENTS = 40;     // panjang ular
const SPEED = 0.18;      // kelenturan
const LINE_WIDTH = 12;   // tebal garis

let mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2
};

// posisi segmen
const snake = Array.from({ length: SEGMENTS }, () => ({
    x: mouse.x,
    y: mouse.y
}));

document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

function update() {
    // kepala mengikuti mouse
    snake[0].x += (mouse.x - snake[0].x) * SPEED;
    snake[0].y += (mouse.y - snake[0].y) * SPEED;

    // badan mengikuti segmen sebelumnya
    for (let i = 1; i < snake.length; i++) {
        snake[i].x += (snake[i - 1].x - snake[i].x) * SPEED;
        snake[i].y += (snake[i - 1].y - snake[i].y) * SPEED;
    }

    draw();
    requestAnimationFrame(update);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.moveTo(snake[0].x, snake[0].y);

    for (let i = 1; i < snake.length; i++) {
        ctx.lineTo(snake[i].x, snake[i].y);
    }

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = LINE_WIDTH;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
}

update();
