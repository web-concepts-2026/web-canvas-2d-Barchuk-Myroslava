const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

let isDrawing = false;
let currentTool = 'draw';

const drawBtn = document.getElementById('drawBtn');
const eraseBtn = document.getElementById('eraseBtn');
const brushsize = document.getElementById('brushsize');
const brushcolor = document.getElementById ('brushcolor');
const undoBtn = document.getElementById('undoBtn');
const history = [];
const clearBtn = document.getElementById('clearBtn');
const stampBtn = document.getElementById('stampBtn');

drawBtn.addEventListener('click', () => {
    currentTool = 'draw';
    drawBtn.classList.add('active');
    eraseBtn.classList.remove('active');
    stampBtn.classList.remove('active');
});

eraseBtn.addEventListener('click', () => {
    currentTool = 'erase';
    eraseBtn.classList.add('active');
    drawBtn.classList.remove('active');
    stampBtn.classList.remove('active');

});

undoBtn.addEventListener('click', () => {
    if (history.length === 0) return;

    const previousState = history.pop();
    ctx.putImageData(previousState, 0, 0);
});

clearBtn.addEventListener('click', () => {
    history.push(ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ));

    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

stampBtn.addEventListener('click', () =>{
    currentTool = 'stamp';
    stampBtn.classList.add('active');
    drawBtn.classList.remove('active');
    eraseBtn.classList.remove('active');

});

function startDrawing(event) {
    history.push(ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ));

    if (currentTool === 'stamp') {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = brushcolor.value;
        ctx.font = `${Number(brushsize.value) * 3}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♫', event.offsetX, event.offsetY);
        return;
    }

    isDrawing = true;

    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
}

function draw(event) {
    if(!isDrawing) return;

    ctx.lineWidth = Number(brushsize.value);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = brushcolor.value;

    if (currentTool === 'erase') {
        ctx.globalCompositeOperation = 'destination-out';
    } else {
        ctx.globalCompositeOperation = 'source-over';
    }

    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
}

function stopDrawing() {
    isDrawing = false;
    ctx.closePath();
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);