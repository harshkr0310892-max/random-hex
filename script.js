// HTML elements ko select kiya
const heading = document.getElementById("heading");
const paragraph = document.getElementById("paragraph");
const bodies = document.getElementById("bodies");
const btn = document.getElementById("btn");

// Helper function: Random hex color generate karne ke liye
const headingpara = () => {
    // 0xffffff tak random number generate karke hex mein convert kar rahe hain
    let color = "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return color;
}

// Helper function: Background ke liye random hex color
function randomhex() {
    let randombackground = "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return randombackground;
}

// Event Listener: Button click hone par sabka color change hoga
btn.addEventListener('click', () => {
    // Body ka background change kar rahe hain
    bodies.style.background = randomhex();
    
    // Heading aur Paragraph ka text color change kar rahe hain
    heading.style.color = headingpara();
    paragraph.style.color = headingpara();
    
    // Button ka design dynamic change kar rahe hain
    btn.style.color = headingpara();
    btn.style.background = randomhex();
});