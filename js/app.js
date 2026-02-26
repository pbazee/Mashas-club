/**
 * Masha's Club - Shared JS Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollReveal();
    initTheme();
    initNavbar();
    initAuth();
});

// Particle System
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = 2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.fillStyle = '#E8B923';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles() {
        for (let i = 0; i < 100; i++) particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Connect particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.strokeStyle = `rgba(232, 185, 35, ${1 - dist / 100})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    createParticles();
    animate();
}

// Scroll Reveal
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Theme Toggle
function initTheme() {
    const theme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
}

// Navbar Scroll Effect
function initNavbar() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Check auth on every page load
    checkAuth();
}

// Authentication Logic
function initAuth() {
    // Check if there is a message in the URL
    const urlParams = new URLSearchParams(window.location.search);
    const msg = urlParams.get('msg');
    if (msg) {
        showToast(msg);
    }
}

function checkAuth() {
    const session = localStorage.getItem('masha_session');
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    // Existing buttons
    const loginLink = navLinks.querySelector('a[href="login.html"]');

    if (session) {
        const auth = JSON.parse(session);
        const dashboardUrl = auth.role === 'admin' ? 'admin.html' : 'dashboard.html';
        const displayName = auth.name || (auth.role === 'admin' ? 'Admin' : 'Partner');

        if (loginLink) {
            loginLink.remove(); // Remove pure login btn
        }

        // Add Dashboard and Logout buttons if not already there
        if (!navLinks.querySelector('.auth-controls')) {
            const controls = document.createElement('div');
            controls.className = 'auth-controls';
            controls.style.display = 'flex';
            controls.style.alignItems = 'center';
            controls.style.gap = '15px';
            controls.innerHTML = `
                <a href="${dashboardUrl}" class="btn btn-primary" style="padding: 8px 20px;">
                    <i class="fas fa-user-circle"></i> ${displayName}
                </a>
                <button onclick="handleLogout()" class="btn btn-outline" style="padding: 8px 12px; border: none; font-size: 1rem; color: var(--text-dim); transition: 0.3s; cursor: pointer;">
                    <i class="fas fa-sign-out-alt"></i>
                </button>
            `;
            navLinks.appendChild(controls);
        }

        // Differentiate Admin Navbar Visually
        if (auth.role === 'admin') {
            const nav = document.querySelector('nav');
            if (nav) {
                nav.style.borderBottom = '2px solid var(--primary)';
                nav.style.boxShadow = '0 4px 30px rgba(232, 185, 35, 0.1)';
            }
        }
    }
}

function handleLogout() {
    localStorage.removeItem('masha_session');
    window.location.href = 'index.html';
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'glass';
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.right = '30px';
    toast.style.padding = '15px 25px';
    toast.style.borderRadius = '12px';
    toast.style.border = '1px solid var(--primary)';
    toast.style.color = 'var(--primary)';
    toast.style.zIndex = '10000';
    toast.style.animation = 'slideUp 0.5s ease-out';
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = '0.5s';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Counter Animation
function animateCounter(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.innerText = Math.floor(target).toLocaleString();
            clearInterval(timer);
        } else {
            el.innerText = Math.floor(current).toLocaleString();
        }
    }, 20);
}

// Confetti Effect
function triggerConfetti() {
    // Simple SVG-based confetti simulation
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.inset = '0';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '9999';
    document.body.appendChild(container);

    const colors = ['#E8B923', '#FFFFFF', '#FFD700', '#B8860B'];
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.width = '10px';
        p.style.height = '10px';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = '50%';
        p.style.top = '50%';
        p.style.borderRadius = '2px';
        container.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const velocity = 5 + Math.random() * 10;
        let x = 0;
        let y = 0;
        let grav = 0;

        const anim = setInterval(() => {
            x += Math.cos(angle) * velocity;
            y += Math.sin(angle) * velocity + grav;
            grav += 0.5;
            p.style.transform = `translate(${x}px, ${y}px) rotate(${x}deg)`;
            if (y > window.innerHeight) {
                clearInterval(anim);
                p.remove();
            }
        }, 16);
    }
    setTimeout(() => container.remove(), 3000);
}

// Booking Logic
function switchBookingTab(tab) {
    const studioGrid = document.getElementById('studio-pane');
    const artistGrid = document.getElementById('artist-pane');
    const btnStudio = document.getElementById('tab-studio');
    const btnArtist = document.getElementById('tab-artist');

    if (!studioGrid || !artistGrid) return;

    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

    const isStudio = tab === 'studio' || tab === 'studios';

    if (isStudio) {
        studioGrid.style.display = 'grid';
        artistGrid.style.display = 'none';
        if (btnStudio) btnStudio.classList.add('active');
    } else {
        studioGrid.style.display = 'none';
        artistGrid.style.display = 'grid';
        if (btnArtist) btnArtist.classList.add('active');
    }
}

function openBookingModal(type, id) {
    const session = localStorage.getItem('masha_session');
    if (!session) {
        window.location.href = `login.html?msg=Please login to book&redirect=booking.html&openModal=${type}&id=${id}`;
        return;
    }

    const modal = document.getElementById('booking-modal');
    const content = document.getElementById('modal-body');
    let data;

    if (type === 'studio') {
        data = MASHA_DATA.studios.find(s => s.id === id);
        content.innerHTML = `
            <div style="text-align: left;">
                <img src="${data.image}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
                <h2>${data.name}</h2>
                <p class="text-dim" style="margin-bottom: 20px;">${data.location} • KES ${data.rate.toLocaleString()}/hr</p>
                <p style="margin-bottom: 30px;">${data.description}</p>
                
                <h3 style="margin-bottom: 15px;">Session Details</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div>
                        <label style="display: block; font-size: 0.8rem; margin-bottom: 5px;">Date</label>
                        <input type="date" class="glass" style="width: 100%; padding: 10px; color: #fff; border-radius: 8px;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.8rem; margin-bottom: 5px;">Duration (Hours)</label>
                        <select id="booking-hours" class="glass" style="width: 100%; padding: 10px; color: #fff; border-radius: 8px;" onchange="updateModalPrice(${data.rate})">
                            <option value="2">2 Hours</option>
                            <option value="4">4 Hours</option>
                            <option value="8">8 Hours (Full Day)</option>
                        </select>
                    </div>
                </div>

                <div class="glass" style="padding: 20px; margin-bottom: 30px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Rate</span>
                        <span>KES ${data.rate.toLocaleString()} /hr</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-weight: 700;">
                        <span>Total Due</span>
                        <span class="text-gold" id="modal-total">KES ${(data.rate * 2).toLocaleString()}</span>
                    </div>
                </div>

                <button class="btn btn-primary" style="width: 100%;" onclick="confirmFinalBooking()">Confirm & Pay</button>
            </div>
        `;
    } else {
        data = MASHA_DATA.artists.find(a => a.id == id);
        content.innerHTML = `
            <div style="text-align: left;">
                <img src="${data.image}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div>
                        <h2>${data.name} <span style="color: #4CC9F0; font-size: 1rem;">✓</span></h2>
                        <p class="text-dim" style="margin-bottom: 10px;">${data.genre} • ${data.followers} Followers</p>
                    </div>
                    <div class="badge ${data.availability === 'Fully booked' ? 'badge-booked' : 'badge-available'}">${data.availability}</div>
                </div>
                <p style="margin-bottom: 30px;">${data.bio}</p>
                
                <h3 style="margin-bottom: 15px;">Session Request</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div>
                        <label style="display: block; font-size: 0.8rem; margin-bottom: 5px;">Proposed Date</label>
                        <input type="date" class="glass" style="width: 100%; padding: 10px; color: #fff; border-radius: 8px;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.8rem; margin-bottom: 5px;">Service Type</label>
                        <select class="glass" style="width: 100%; padding: 10px; color: #fff; border-radius: 8px;">
                            <option>Studio Feature</option>
                            <option>Songwriting Collab</option>
                            <option>Live Performance</option>
                            <option>Masterclass</option>
                        </select>
                    </div>
                </div>

                <div class="glass" style="padding: 20px; margin-bottom: 30px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Booking Charge</span>
                        <span>KES ${data.hourlyRate.toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-weight: 700;">
                        <span>Total Estimate</span>
                        <span class="text-gold">KES ${data.hourlyRate.toLocaleString()}</span>
                    </div>
                </div>

                <button class="btn btn-primary" style="width: 100%;" onclick="confirmFinalBooking('${data.name}')">Request Session</button>
            </div>
        `;
    }

    modal.style.display = 'flex';
}

function updateModalPrice(rate) {
    const hours = document.getElementById('booking-hours').value;
    const total = rate * hours;
    document.getElementById('modal-total').innerText = `KES ${total.toLocaleString()}`;
}

function closeBookingModal() {
    document.getElementById('booking-modal').style.display = 'none';
}

function confirmFinalBooking(name) {
    closeBookingModal();
    triggerConfetti();
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        if (name) {
            successModal.querySelector('p').innerText = `Your request for a session with ${name} has been sent. We'll pulse you once confirmed.`;
        }
        successModal.style.display = 'flex';
    } else {
        alert('Booking Confirmed! 🎉');
    }
}
