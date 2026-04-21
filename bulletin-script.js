 function sayHi() {
    alert("✦ You waved! Hope you're having a matcha-filled day! ✦");
}

document.addEventListener('DOMContentLoaded', function() {
    console.log("Page logic loaded!");
    
    
    // --- 1. CLOCK LOGIC (Homepage) ---
    const clockElement = document.getElementById('clock');
    
    if (clockElement) {
        function updateClock() {
            const now = new Date();
            const timeString = now.toLocaleTimeString();
            clockElement.innerText = timeString;
        }
        setInterval(updateClock, 1000);
        updateClock();
        console.log("Clock initialized!");
    }

    

    // --- 2. DRAGGABLE LOGIC (Board Page) ---
    const board = document.getElementById('board');
    
    if (board) {
        // Look for every element with the class "draggable"
        const elements = document.querySelectorAll('.draggable');
        const draggies = [];

        for (var i = 0; i < elements.length; i++) {
            var element = elements[i];
            var draggie = new Draggabilly(element, {
                containment: '#board' 
            });
            draggies.push(draggie);
        }
        console.log("Draggables initialized on board!");
    }
});


// --- 3. Curso trail (all pages) ---
let lastStarTime = 0;

document.addEventListener('mousemove', function(e) {
    const currentTime = new Date().getTime();
    
    // 1. Create the star element
    if(currentTime - lastStarTime> 50){
    const star = document.createElement('div');
    star.className = 'cursor-star';
    star.innerHTML = '⭐'; // You can change this to '✨' or any emoji
    
    // 2. Set the position to your mouse coordinates
    star.style.left = e.pageX + 'px';
    star.style.top = e.pageY + 'px';
    
    // 3. Add a random size for variety
    const size = Math.random() *15 + 10 + 'px';
    star.style.fontSize = size;

    // 4. Add it to the body
    document.body.appendChild(star);

    // 5. Remove it after 1 second so the page doesn't get cluttered
    setTimeout(() => {
        star.remove();
    }, 1000);
    }

});