document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            updateThemeIcon('dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
            updateThemeIcon('light-mode');
        }
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark-mode') {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    }

    // 2. Scroll Reveal Animation
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 3. Projects Data
    const projects = [
        {
            title: "EcoTrack",
            description: "A full-stack sustainability tracker built with React and Node.js. Helps users monitor their carbon footprint and find local recycling centers.",
            tech: ["React", "Node.js", "MongoDB"],
            link: "#",
            github: "https://github.com/puniths-debug/ecotrack"
        },
        {
            title: "DevConnect",
            description: "A social networking platform for developers. Features include profile creation, post sharing, and real-time messaging using Socket.io.",
            tech: ["Next.js", "Firebase", "Tailwind"],
            link: "#",
            github: "https://github.com/puniths-debug/devconnect"
        },
        {
            title: "TaskFlow",
            description: "A minimalist Kanban-style task management app focused on productivity. Includes drag-and-drop features and local storage persistence.",
            tech: ["JavaScript", "HTML/CSS", "LocalStorage"],
            link: "#",
            github: "https://github.com/puniths-debug/taskflow"
        }
    ];

    const projectsGrid = document.getElementById('projects-grid');
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card reveal';
        card.innerHTML = `
            <div class="project-img">
                <i class="fas fa-code-branch" style="font-size: 3rem; color: var(--border);"></i>
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="skill-tags" style="margin-bottom: 1.5rem;">
                    ${project.tech.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.link}" class="project-link">Live Demo <i class="fas fa-external-link-alt"></i></a>
                    <a href="${project.github}" class="project-link">GitHub <i class="fab fa-github"></i></a>
                </div>
            </div>
        `;
        projectsGrid.appendChild(card);
        revealObserver.observe(card);
    });

    // 4. Header State
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.boxShadow = 'var(--shadow)';
        } else {
            header.style.padding = '0';
            header.style.boxShadow = 'none';
        }
    });

    // 5. Form Handling (Mailto Method - No Verification Needed)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            const subject = encodeURIComponent(`Portfolio Message from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            
            // This opens the user's default email app
            window.location.href = `mailto:p1025356@gmail.com?subject=${subject}&body=${body}`;
            
            alert('Opening your email app to send the message...');
            contactForm.reset();
        });
    }
});
