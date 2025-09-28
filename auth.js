const Auth = {
  isLoggedIn: false,
  currentUser: null,
  
  // Simulated user database (in a real app, this would be on a server)
  users: JSON.parse(localStorage.getItem('users') || '[]'),
  
  init() {
    // Check if user is logged in from previous session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
      this.isLoggedIn = true;
      this.showApp();
    } else {
      this.showLogin();
    }
    
    // Set up event listeners
    this.setupEventListeners();
  },
  
  setupEventListeners() {
    // Login form submission
    document.getElementById('login-form').addEventListener('submit', e => {
      e.preventDefault();
      this.login();
    });
    
    // Signup link click
    document.getElementById('signup-link').addEventListener('click', e => {
      e.preventDefault();
      document.getElementById('signup-modal').style.display = 'flex';
    });
    
    // Close signup modal
    document.getElementById('close-signup').addEventListener('click', () => {
      document.getElementById('signup-modal').style.display = 'none';
    });
    
    // Signup form submission
    document.getElementById('signup-form').addEventListener('submit', e => {
      e.preventDefault();
      this.register();
    });
    
    // Logout button click
    document.getElementById('logout-btn').addEventListener('click', () => {
      this.logout();
    });
  },
  
  login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Find user
    const user = this.users.find(u => u.username === username && u.password === password);
    
    if (user) {
      this.currentUser = user;
      this.isLoggedIn = true;
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.showApp();
    } else {
      alert('Invalid username or password');
    }
  },
  
  register() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    // Validation
    if (password !== confirm) {
      alert('Passwords do not match!');
      return;
    }
    
    if (this.users.some(u => u.username === username)) {
      alert('Username already exists!');
      return;
    }
    
    if (this.users.some(u => u.email === email)) {
      alert('Email already registered!');
      return;
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      username,
      password,
      points: 0,
      activities: {
        treesPlanted: 0,
        wasteWeeks: 0,
        cleanups: 0
      }
    };
    
    // Add to users array
    this.users.push(newUser);
    
    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(this.users));
    
    alert('Account created successfully! Please log in.');
    document.getElementById('signup-modal').style.display = 'none';
  },
  
  logout() {
    this.isLoggedIn = false;
    this.currentUser = null;
    localStorage.removeItem('currentUser');
    this.showLogin();
  },
  
  showLogin() {
    document.getElementById('login-page').style.display = 'flex';
    document.getElementById('app-content').style.display = 'none';
  },
  
  showApp() {
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('app-content').style.display = 'block';
    
    // Update UI with user data
    document.getElementById('user-points').textContent = this.currentUser.points;
    document.getElementById('trees-planted').textContent = this.currentUser.activities.treesPlanted;
    document.getElementById('waste-weeks').textContent = this.currentUser.activities.wasteWeeks;
    document.getElementById('cleanups').textContent = this.currentUser.activities.cleanups;
  }
};

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
});