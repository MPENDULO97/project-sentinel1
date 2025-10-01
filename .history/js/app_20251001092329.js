// Main application JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Initialize the application
    initializeApp();
});

function initializeApp() {
    loadPoliceRequests();
    updateStats();
}

function loadPoliceRequests() {
    const requests = [
        {
            id: 1,
            title: "Can anyone identify this person?",
            description: "We're looking for information about this individual in connection with a recent burglary in the downtown area. The incident occurred on October 15th around 2:00 AM.",
            type: "suspect",
            date: "2024-10-20",
            location: "Downtown Area",
            status: "active"
        },
        {
            id: 2,
            title: "Information needed about stolen vehicle",
            description: "A blue 2022 Honda Civic was stolen from the shopping mall parking lot. License plate XYZ-123. Any information about its current location would be helpful.",
            type: "vehicle",
            date: "2024-10-18",
            location: "Shopping Mall Area",
            status: "active"
        },
        {
            id: 3,
            title: "Witnesses needed for hit-and-run",
            description: "We're seeking witnesses to a hit-and-run accident at Main Street and 5th Avenue. The vehicle fled the scene heading north.",
            type: "witness",
            date: "2024-10-22",
            location: "Main St & 5th Ave",
            status: "active"
        }
    ];

    const container = document.getElementById('requestsContainer');
    if (container) {
        container.innerHTML = requests.map(request => `
            <div class="request-card">
                <h3>${request.title}</h3>
                <p>${request.description}</p>
                <div class="request-meta">
                    <span><strong>Location:</strong> ${request.location}</span>
                    <span><strong>Date:</strong> ${new Date(request.date).toLocaleDateString()}</span>
                    <span class="status-${request.status}">${request.status.toUpperCase()}</span>
                </div>
                <button onclick="viewRequestDetails(${request.id})" class="btn-secondary">Provide Information</button>
            </div>
        `).join('');
    }
}

function viewRequestDetails(requestId) {
    alert(`This would open a detailed view for request #${requestId} and allow anonymous information submission. In a real system, this would connect to the tip submission form.`);
    // Scroll to report section
    document.getElementById('report').scrollIntoView({ behavior: 'smooth' });
}

function updateStats() {
    // This would typically fetch from an API
    console.log('Updating statistics...');
}