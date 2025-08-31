// Virtual Study Group Platform - Main JavaScript File

// Global Variables
let currentUser = {
    name: "Student Name",
    email: "student@university.edu",
    points: 1250,
    groups: ["math", "physics"],
    avatar: "https://via.placeholder.com/120"
};

let groups = {
    math: {
        name: "Mathematics Study Group",
        members: 12,
        description: "Advanced calculus and linear algebra discussions",
        messages: [
            { sender: "Sarah", time: "2:30 PM", content: "Hey everyone! Ready for today's study session?" },
            { sender: "John", time: "2:32 PM", content: "Yes! I have some questions about derivatives." }
        ]
    },
    physics: {
        name: "Operating System Lab Group",
        members: 8,
        description: "First come first serve(fcfs),Shortest Job First Serve(SJFS)",
        messages: [
            { sender: "Aarvi", time: "1:15 PM", content: "Don't forget about tomorrow's lab report deadline!" }
        ]
    }
};

let resources = [
    {
        id: 1,
        title: "Calculus Formulas Cheat Sheet",
        type: "pdf",
        group: "math",
        author: "Sarah M.",
        date: "2 days ago"
    },
    {
        id: 2,
        title: "Gate Smashers OS Course",
        type: "link",
        group: "OS",
        author: "John D.",
        date: "1 week ago"
    }
];

let sessions = [
    {
        id: 1,
        title: "Math Study Session",
        group: "math",
        date: "2024-01-27",
        time: "15:00",
        duration: 90,
        description: "Calculus Review"
    }
];

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const modals = document.querySelectorAll('.modal');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    initializeForms();
    initializeCalendar();
    loadDashboardData();
    setupEventListeners();
});

// Navigation System
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            showSection(targetSection);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Load section-specific data
        switch(sectionId) {
            case 'groups':
                loadGroupsData();
                break;
            case 'resources':
                loadResourcesData();
                break;
            case 'schedule':
                loadScheduleData();
                break;
            case 'profile':
                loadProfileData();
                break;
        }
    }
}

// Modal System
function initializeModals() {
    // Close modal when clicking outside or on close button
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('modal-close')) {
                closeModal(modal.id);
            }
        });
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    closeModal(modal.id);
                }
            });
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Dashboard Functions
function loadDashboardData() {
    document.getElementById('username').textContent = currentUser.name;
    document.getElementById('group-count').textContent = currentUser.groups.length;
    document.getElementById('points').textContent = currentUser.points.toLocaleString();
    document.getElementById('upcoming-sessions').textContent = sessions.length;
    
    updateActivityFeed();
    updateUpcomingSessions();
}

function updateActivityFeed() {
    const activityList = document.getElementById('activity-list');
    // Add more activities dynamically
    const activities = [
        { icon: 'comment', content: '<strong>Math Study Group:</strong> New message from Sarah', time: '2 minutes ago' },
        { icon: 'file-upload', content: '<strong>Physics Group:</strong> New resource uploaded', time: '1 hour ago' },
        { icon: 'calendar-plus', content: '<strong>Chemistry Group:</strong> Session scheduled for tomorrow', time: '3 hours ago' }
    ];
    
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <i class="fas fa-${activity.icon}"></i>
            <div class="activity-content">
                <p>${activity.content}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

function updateUpcomingSessions() {
    const sessionList = document.getElementById('session-list');
    sessionList.innerHTML = sessions.map(session => `
        <div class="session-item">
            <div class="session-time">
                <span class="time">${formatTime(session.time)}</span>
                <span class="date">${formatDate(session.date)}</span>
            </div>
            <div class="session-info">
                <h4>${session.title}</h4>
                <p>${session.description}</p>
            </div>
            <button class="btn-join" onclick="joinSession('${session.id}')">Join</button>
        </div>
    `).join('');
}

// Group Functions
function loadGroupsData() {
    const groupsGrid = document.getElementById('groups-grid');
    groupsGrid.innerHTML = Object.keys(groups).map(groupId => {
        const group = groups[groupId];
        return `
            <div class="group-card">
                <div class="group-header">
                    <h3>${group.name}</h3>
                    <span class="member-count">${group.members} members</span>
                </div>
                <p class="group-description">${group.description}</p>
                <div class="group-actions">
                    <button class="btn-secondary" onclick="openGroupChat('${groupId}')">
                        <i class="fas fa-comment"></i> Chat
                    </button>
                    <button class="btn-secondary" onclick="startVideoCall('${groupId}')">
                        <i class="fas fa-video"></i> Video Call
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function openGroupChat(groupId) {
    const group = groups[groupId];
    if (!group) return;
    
    document.getElementById('chat-group-name').textContent = group.name + ' Chat';
    
    const chatMessages = document.getElementById('chat-messages');
    chatMessages.innerHTML = group.messages.map(message => `
        <div class="message">
            <div class="message-avatar">${message.sender.charAt(0)}</div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">${message.sender}</span>
                    <span class="message-time">${message.time}</span>
                </div>
                <p>${message.content}</p>
            </div>
        </div>
    `).join('');
    
    openModal('chat-modal');
    
    // Setup chat input
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-message');
    
    function sendMessage() {
        const messageText = chatInput.value.trim();
        if (messageText) {
            const newMessage = {
                sender: currentUser.name,
                time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                content: messageText
            };
            
            groups[groupId].messages.push(newMessage);
            
            // Add message to chat
            const messageElement = document.createElement('div');
            messageElement.className = 'message';
            messageElement.innerHTML = `
                <div class="message-avatar">${newMessage.sender.charAt(0)}</div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">${newMessage.sender}</span>
                        <span class="message-time">${newMessage.time}</span>
                    </div>
                    <p>${newMessage.content}</p>
                </div>
            `;
            
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            chatInput.value = '';
        }
    }
    
    sendButton.onclick = sendMessage;
    chatInput.onkeypress = function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };
}

function startVideoCall(groupId) {
    const group = groups[groupId];
    if (!group) return;
    
    document.getElementById('video-group-name').textContent = group.name + ' Video Call';
    openModal('video-modal');
    
    // Initialize video call (mock implementation)
    initializeVideoCall();
}

function initializeVideoCall() {
    const mainVideo = document.getElementById('main-video');
    const participantVideos = document.getElementById('participant-videos');
    
    // Mock video stream
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
            mainVideo.srcObject = stream;
        })
        .catch(err => {
            console.log('Video access denied:', err);
            // Show placeholder
            mainVideo.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
        });
    
    // Add mock participants
    participantVideos.innerHTML = `
        <div class="participant-video">
            <div class="video-overlay">Sarah</div>
        </div>
        <div class="participant-video">
            <div class="video-overlay">John</div>
        </div>
    `;
    
    // Setup video controls
    setupVideoControls();
}

function setupVideoControls() {
    const toggleVideo = document.getElementById('toggle-video');
    const toggleAudio = document.getElementById('toggle-audio');
    const shareScreen = document.getElementById('share-screen');
    const leaveCall = document.getElementById('leave-call');
    
    let videoEnabled = true;
    let audioEnabled = true;
    
    toggleVideo.onclick = function() {
        videoEnabled = !videoEnabled;
        this.style.background = videoEnabled ? '#667eea' : '#dc3545';
        this.innerHTML = videoEnabled ? '<i class="fas fa-video"></i>' : '<i class="fas fa-video-slash"></i>';
    };
    
    toggleAudio.onclick = function() {
        audioEnabled = !audioEnabled;
        this.style.background = audioEnabled ? '#667eea' : '#dc3545';
        this.innerHTML = audioEnabled ? '<i class="fas fa-microphone"></i>' : '<i class="fas fa-microphone-slash"></i>';
    };
    
    shareScreen.onclick = function() {
        // Mock screen sharing
        showNotification('Screen sharing started');
    };
    
    leaveCall.onclick = function() {
        closeModal('video-modal');
        showNotification('Left the call');
    };
}

// Resource Functions
function loadResourcesData() {
    const resourcesGrid = document.getElementById('resources-grid');
    resourcesGrid.innerHTML = resources.map(resource => `
        <div class="resource-card" data-type="${resource.type}">
            <div class="resource-icon">
                <i class="fas fa-${getResourceIcon(resource.type)}"></i>
            </div>
            <div class="resource-info">
                <h4>${resource.title}</h4>
                <p>Shared by ${resource.author} • ${groups[resource.group].name}</p>
                <span class="resource-date">${resource.date}</span>
            </div>
            <div class="resource-actions">
                <button class="btn-icon" title="Download" onclick="downloadResource(${resource.id})">
                    <i class="fas fa-download"></i>
                </button>
                <button class="btn-icon" title="Share" onclick="shareResource(${resource.id})">
                    <i class="fas fa-share"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Setup resource filters
    setupResourceFilters();
}

function getResourceIcon(type) {
    const icons = {
        pdf: 'file-pdf',
        link: 'link',
        notes: 'sticky-note',
        video: 'play-circle'
    };
    return icons[type] || 'file';
}

function setupResourceFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const resourceCards = document.querySelectorAll('.resource-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter resources
            resourceCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-type') === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function downloadResource(resourceId) {
    showNotification('Downloading resource...');
}

function shareResource(resourceId) {
    showNotification('Resource link copied to clipboard!');
}

// Schedule Functions
function loadScheduleData() {
    initializeCalendar();
}

function initializeCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    const currentMonthElement = document.getElementById('current-month');
    const prevButton = document.getElementById('prev-month');
    const nextButton = document.getElementById('next-month');
    
    let currentDate = new Date();
    
    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        currentMonthElement.textContent = new Date(year, month).toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
        
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();
        
        let calendarHTML = '';
        
        // Add day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            calendarHTML += `<div class="calendar-day-header">${day}</div>`;
        });
        
        // Add empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            calendarHTML += '<div class="calendar-day empty"></div>';
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const isToday = today.getDate() === day && 
                           today.getMonth() === month && 
                           today.getFullYear() === year;
            
            const dayClass = isToday ? 'calendar-day today' : 'calendar-day';
            calendarHTML += `<div class="${dayClass}" onclick="selectDate(${year}, ${month}, ${day})">${day}</div>`;
        }
        
        calendarGrid.innerHTML = calendarHTML;
    }
    
    prevButton.onclick = function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    };
    
    nextButton.onclick = function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    };
    
    renderCalendar();
}

function selectDate(year, month, day) {
    const selectedDate = new Date(year, month, day);
    showNotification(`Selected date: ${selectedDate.toDateString()}`);
}

// Profile Functions
function loadProfileData() {
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-image').src = currentUser.avatar;
    
    // Setup dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    darkModeToggle.addEventListener('change', function() {
        document.body.classList.toggle('dark-mode', this.checked);
        localStorage.setItem('darkMode', this.checked);
    });
    
    // Load saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    darkModeToggle.checked = savedDarkMode;
    document.body.classList.toggle('dark-mode', savedDarkMode);
}

// Form Handlers
function initializeForms() {
    // Create Group Form
    const createGroupForm = document.getElementById('create-group-form');
    createGroupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const groupName = document.getElementById('group-name').value;
        const groupSubject = document.getElementById('group-subject').value;
        const groupDescription = document.getElementById('group-description').value;
        const groupPrivacy = document.getElementById('group-privacy').value;
        
        // Create new group
        const groupId = groupSubject.toLowerCase().replace(/\s+/g, '-');
        groups[groupId] = {
            name: groupName,
            members: 1,
            description: groupDescription,
            privacy: groupPrivacy,
            messages: []
        };
        
        currentUser.groups.push(groupId);
        
        showNotification('Group created successfully!');
        closeModal('create-group-modal');
        createGroupForm.reset();
        
        if (document.getElementById('groups').classList.contains('active')) {
            loadGroupsData();
        }
    });
    
    // Upload Resource Form
    const uploadResourceForm = document.getElementById('upload-resource-form');
    const resourceTypeSelect = document.getElementById('resource-type');
    const fileUploadGroup = document.getElementById('file-upload-group');
    const linkInputGroup = document.getElementById('link-input-group');
    
    resourceTypeSelect.addEventListener('change', function() {
        if (this.value === 'link') {
            fileUploadGroup.style.display = 'none';
            linkInputGroup.style.display = 'block';
        } else {
            fileUploadGroup.style.display = 'block';
            linkInputGroup.style.display = 'none';
        }
    });
    
    uploadResourceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('resource-title').value;
        const type = document.getElementById('resource-type').value;
        const group = document.getElementById('resource-group').value;
        
        const newResource = {
            id: resources.length + 1,
            title: title,
            type: type,
            group: group,
            author: currentUser.name,
            date: 'Just now'
        };
        
        resources.push(newResource);
        
        showNotification('Resource uploaded successfully!');
        closeModal('upload-resource-modal');
        uploadResourceForm.reset();
        
        if (document.getElementById('resources').classList.contains('active')) {
            loadResourcesData();
        }
    });
    
    // Schedule Session Form
    const scheduleSessionForm = document.getElementById('schedule-session-form');
    scheduleSessionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('session-title').value;
        const group = document.getElementById('session-group').value;
        const date = document.getElementById('session-date').value;
        const time = document.getElementById('session-time').value;
        const duration = document.getElementById('session-duration').value;
        const description = document.getElementById('session-description').value;
        
        const newSession = {
            id: sessions.length + 1,
            title: title,
            group: group,
            date: date,
            time: time,
            duration: parseInt(duration),
            description: description
        };
        
        sessions.push(newSession);
        
        showNotification('Session scheduled successfully!');
        closeModal('schedule-session-modal');
        scheduleSessionForm.reset();
        
        if (document.getElementById('schedule').classList.contains('active')) {
            loadScheduleData();
        }
    });
}

// Event Listeners
function setupEventListeners() {
    // Create Group Button
    document.getElementById('create-group-btn').addEventListener('click', function() {
        openModal('create-group-modal');
    });
    
    // Upload Resource Button
    document.getElementById('upload-resource-btn').addEventListener('click', function() {
        openModal('upload-resource-modal');
    });
    
    // Schedule Session Button
    document.getElementById('schedule-session-btn').addEventListener('click', function() {
        openModal('schedule-session-modal');
    });
    
    // Group Search
    const groupSearch = document.getElementById('group-search');
    if (groupSearch) {
        groupSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const availableGroups = document.getElementById('available-groups');
            
            // Mock search results
            if (searchTerm.length > 0) {
                availableGroups.innerHTML = `
                    <div class="group-card joinable">
                        <div class="group-header">
                            <h3>Chemistry Study Circle</h3>
                            <span class="member-count">15 members</span>
                        </div>
                        <p class="group-description">Organic chemistry problem solving</p>
                        <button class="btn-primary" onclick="joinGroup('chemistry')">Join Group</button>
                    </div>
                `;
            }
        });
    }
}

// Utility Functions
function formatTime(timeString) {
    const time = new Date(`2000-01-01T${timeString}`);
    return time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    
    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    }
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === tomorrow.toDateString()) {
        return 'Tomorrow';
    }
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #667eea;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function joinGroup(groupId) {
    if (!currentUser.groups.includes(groupId)) {
        currentUser.groups.push(groupId);
        showNotification('Successfully joined the group!');
        
        // Add to groups object if not exists
        if (!groups[groupId]) {
            groups[groupId] = {
                name: groupId.charAt(0).toUpperCase() + groupId.slice(1) + ' Study Group',
                members: 1,
                description: 'New study group',
                messages: []
            };
        }
        
        loadGroupsData();
    }
}

function joinSession(sessionId) {
    showNotification('Joining session...');
    // In a real app, this would redirect to the session room
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);
