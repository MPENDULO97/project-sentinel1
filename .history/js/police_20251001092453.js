// Police portal functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('policeLoginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handlePoliceLogin();
        });
    }

    // Check if we're on the dashboard page
    if (window.location.pathname.includes('police-dashboard.html')) {
        loadPoliceDashboard();
    }
});

function handlePoliceLogin() {
    // In a real system, this would validate against a secure backend
    // For demo purposes, we'll allow any login
    
    const badgeNumber = document.getElementById('badgeNumber').value;
    
    if (!badgeNumber) {
        alert('Please enter your badge number');
        return;
    }

    // Simulate login process
    simulateLogin(() => {
        // Redirect to dashboard on successful login
        window.location.href = 'police-dashboard.html';
    });
}

function simulateLogin(callback) {
    const loginBtn = document.querySelector('#policeLoginForm button[type="submit"]');
    const originalText = loginBtn.textContent;
    
    loginBtn.textContent = 'Authenticating...';
    loginBtn.disabled = true;

    setTimeout(() => {
        // Store demo login state
        localStorage.setItem('policeLoggedIn', 'true');
        localStorage.setItem('demoBadgeNumber', document.getElementById('badgeNumber').value);
        
        callback();
    }, 1500);
}

function loadPoliceDashboard() {
    // Check if user is logged in (demo version)
    if (!localStorage.getItem('policeLoggedIn')) {
        window.location.href = 'police-login.html';
        return;
    }

    displayDemoTips();
    setupDashboardInteractions();
}

function displayDemoTips() {
    const demoData = {
        stats: {
            totalTips: 47,
            newTips: 8,
            inInvestigation: 15,
            resolved: 24
        },
        recentTips: [
            {
                id: 'T' + Date.now(),
                type: 'suspect',
                description: 'Saw individual matching description near 5th Ave. Was wearing red jacket and blue jeans.',
                location: '5th Ave & Main St',
                date: new Date().toISOString(),
                status: 'new',
                priority: 'high'
            },
            {
                id: 'T' + (Date.now() - 1000000),
                type: 'location',
                description: 'Abandoned vehicle matching stolen car report behind old warehouse on Industrial Rd.',
                location: 'Industrial Road',
                date: new Date(Date.now() - 1000000).toISOString(),
                status: 'new',
                priority: 'medium'
            },
            {
                id: 'T' + (Date.now() - 2000000),
                type: 'general',
                description: 'Overheard conversation about planned activity at the downtown mall this weekend.',
                location: 'City Center',
                date: new Date(Date.now() - 2000000).toISOString(),
                status: 'in investigation',
                priority: 'low'
            }
        ]
    };

    // Update stats
    document.getElementById('totalTips').textContent = demoData.stats.totalTips;
    document.getElementById('newTips').textContent = demoData.stats.newTips;
    document.getElementById('inInvestigation').textContent = demoData.stats.inInvestigation;
    document.getElementById('resolved').textContent = demoData.stats.resolved;

    // Display recent tips
    const tipsContainer = document.getElementById('recentTips');
    if (tipsContainer) {
        tipsContainer.innerHTML = demoData.recentTips.map(tip => `
            <tr>
                <td>${tip.id}</td>
                <td>${tip.type}</td>
                <td>${tip.description.substring(0, 50)}...</td>
                <td>${tip.location}</td>
                <td>${new Date(tip.date).toLocaleDateString()}</td>
                <td><span class="status-${tip.status.replace(' ', '-')}">${tip.status.toUpperCase()}</span></td>
                <td>
                    <button onclick="viewTipDetails('${tip.id}')" class="btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.8rem;">View</button>
                </td>
            </tr>
        `).join('');
    }
}

function setupDashboardInteractions() {
    // Add event listeners for dashboard functionality
    document.getElementById('createRequestBtn')?.addEventListener('click', createAssistanceRequest);
    document.getElementById('refreshTipsBtn')?.addEventListener('click', refreshTips);
}

function viewTipDetails(tipId) {
    alert(`This would show detailed view for tip ${tipId} with full information and investigation tools.\n\nIn a real system, this would include:\n- Full tip details\n- Uploaded media\n- Investigation notes\n- Assignment features\n- Status updates`);
}

function createAssistanceRequest() {
    alert('This would open a form to create a new police assistance request for the public board.');
}

function refreshTips() {
    alert('Refreshing tips from the secure database...');
    // In real system, this would fetch latest tips from API
    displayDemoTips(); // Reload demo data
}

// Logout functionality
function policeLogout() {
    localStorage.removeItem('policeLoggedIn');
    localStorage.removeItem('demoBadgeNumber');
    window.location.href = 'police-login.html';
}