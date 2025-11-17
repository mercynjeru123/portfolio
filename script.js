console.log("JS file loaded!");

const button = document.getElementById('changeBtn');
const img = document.querySelector('.fullpageimg img');

if (button && img) {
  button.addEventListener('click', () => {
    img.src = 'download (2).jpg';
  });
}
document.addEventListener('DOMContentLoaded', function() {
    const title = document.getElementById('title');
    
    // Start pulsing immediately
    title.style.animation = 'pulse 2s infinite ease-in-out';
    title.style.color = 'meduimpurple';
    
    // More intense pulse on hover
    title.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 0.5s infinite ease-in-out';
        this.style.color = 'mediumpurple';
    });
    
    title.addEventListener('mouseleave', function() {
        this.style.animation = 'pulse 2s infinite ease-in-out';
        this.style.color = 'meduimpurple';
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const img = document.querySelector('img[alt="Contact illustration"]');
    
    const wrapper = document.createElement('div');
    wrapper.style.cssText = `
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 170px;
        height: 170px;
        background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
        border-radius: 50%;
        transition: all 0.3s ease;
        cursor: pointer;
    `;
    
    wrapper.addEventListener('mouseenter', function() {
        this.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
        this.style.transform = 'scale(1.05)';
    });
    
    wrapper.addEventListener('mouseleave', function() {
        this.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecec4)';
        this.style.transform = 'scale(1)';
    });
    
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);
    
    img.style.cssText = `
        width: 150px;
        height: 150px;
        object-fit: cover;
        border-radius: 50%;
        display: block;
    `;
});

document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the CV page
    const isABPage =
                    window.location.pathname.includes('About') || 
                    window.location.pathname.includes('Me') ||
                    window.location.pathname.includes('AboutMe') ;
    
    if (!isABPage) return; // Exit if not on CV page
    
    const header = document.querySelector('h1');
    header.style.cssText = `
        background: linear-gradient(45deg, #667eea, #764ba2);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-size: 3em;
        text-align: center;
        animation: fadeInUp 3s ease;
        font-family: cursive;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
});
const btn = document.getElementById("dropBtn");
const menu = document.getElementById("dropMenu");

btn.addEventListener("click", () => {
  menu.style.display = (menu.style.display === "none") ? "block" : "none";
});

const toggleBtn = document.getElementById("modeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  console.log("Dark mode toggled");
});
