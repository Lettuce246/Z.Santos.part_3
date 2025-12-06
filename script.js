//Giant Canvas
const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

context.canvas.width = 2200;
context.canvas.height = 1000;

let particleArray;

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

//Creating Particles
function particle(x, y, dx, dy, radius, color) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.color = color;


}

//Particle Creation
particle.prototype.draw = function(){
    context.beginPath()
    context.arc(this.x, this.y, radius, 0, Math.PI * 2, false)
    context.fillStyle = this.color;
    context.fill()
}

particle.prototype.update = function() {

    //bounce
    if(this.x + radius > canvas.width || this.x - radius < 0) {
        this.dx = -this.dx
    }

    if(this.y + radius > 1000 || this.y - radius < 0) {
        this.dy = -this.dy
    }
    //moving
    this.x += this.dx;
    this.y += this.dy;

    this.draw();
}

function init() {
       particleArray = []
    for(var i=0; i<=20; i++) {
        //Particle Size
        radius = Math.random() * 30 + 15;
        //Particle Velocity
        x = Math.random() * (2200 + radius * 2)
        y = Math.random() * (1000 - radius * 2)
        dx =  Math.random() * 7 - 1;
        dy =  Math.random() * 7 - 1;
        //Particle Color
        color = `hsl(${Math.random() * 360}, 70%, 50%)`;
        particleArray.push(new particle(x, y, dx, dy, radius, color))
    }
}

function animate(){
    requestAnimationFrame(animate)
    context.clearRect(0, 0, 2200, 1000)
    for(var i=0;i<particleArray.length;i++){
       particleArray[i].update();
    }
}

init()
animate()

//Coords Tracking
const mousePosition = {x: 0, y: 0};
const xCoordDisplay = document.getElementById('x-coord');
const yCoordDisplay = document.getElementById('y-coord');

const cursorPosition = {
    x: 0,
    y: 0
};

canvas.addEventListener('mousemove', function(event) {

    const rect = canvas.getBoundingClientRect();

    cursorPosition.x = event.clientX - rect.left;
    cursorPosition.y = event.clientY - rect.top;

    updateDisplay();

});

function updateDisplay() {
    xCoordDisplay.textContent = cursorPosition.x.toFixed(0);
    yCoordDisplay.textContent = cursorPosition.y.toFixed(0);
}


//Particle/Cursor Tracking

const distanceValueEl = document.getElementById('distanceValue');


function calculateDistance(p1, p2) {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;

    return Math.sqrt(dx * dx + dy * dy);
}

const dist = calculateDistance(particle, cursorPosition);

distanceValueEl.textContent = dist.toFixed(2);






















