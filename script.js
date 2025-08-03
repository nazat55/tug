function sapa() {
    alert("yokoso sakasama no sekai");
}

// Dark mode toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'enabled') {
    enableDarkMode();
}

darkModeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
});

function enableDarkMode() {
    body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'enabled');
    darkModeToggle.innerHTML = '<span class="toggle-icon">☀️</span> Light Mode';
    
    // Smooth transition for dark mode
    document.documentElement.style.transition = 'background-color 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
}

function disableDarkMode() {
    body.classList.remove('dark-mode');
    localStorage.setItem('darkMode', 'disabled');
    darkModeToggle.innerHTML = '<span class="toggle-icon">🌙</span> Dark Mode';
}

// Enhanced page load animation
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const teamSection = document.querySelector('.team-section');
    const title = document.querySelector('h1');
    
    // Initial state
    title.style.opacity = '0';
    title.style.transform = 'translateY(-20px)';
    title.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    
    teamSection.style.opacity = '0';
    teamSection.style.transform = 'translateY(20px)';
    teamSection.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s';
    
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + index * 0.1}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + index * 0.1}s`;
    });
    
    // Animate in
    requestAnimationFrame(() => {
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
        
        teamSection.style.opacity = '1';
        teamSection.style.transform = 'translateY(0)';
        
        sections.forEach(section => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        });
    });
    
    // Remove transition after animation completes
    setTimeout(() => {
        title.style.transition = '';
        teamSection.style.transition = '';
        sections.forEach(section => {
            section.style.transition = '';
        });
    }, 1000);
});