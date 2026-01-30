// API Configuration
const API_URL = 'http://localhost:3000/api';

// State
let token = localStorage.getItem('token');
let currentUser = JSON.parse(localStorage.getItem('user') || 'null');
let editingContactId = null;

// DOM Elements
const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginError = document.getElementById('login-error');
const registerError = document.getElementById('register-error');
const contactForm = document.getElementById('contact-form');
const contactsList = document.getElementById('contacts-list');
const contactCount = document.getElementById('contact-count');
const userEmail = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tabBtns = document.querySelectorAll('.tab-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  if (token && currentUser) {
    showApp();
    loadContacts();
  } else {
    showAuth();
  }
  setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
  // Tab switching
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Auth forms
  loginForm.addEventListener('submit', handleLogin);
  registerForm.addEventListener('submit', handleRegister);

  // Logout
  logoutBtn.addEventListener('click', handleLogout);

  // Contact form
  contactForm.addEventListener('submit', handleContactSubmit);
  cancelBtn.addEventListener('click', cancelEdit);
}

// Tab Switching
function switchTab(tab) {
  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  loginForm.classList.toggle('hidden', tab !== 'login');
  registerForm.classList.toggle('hidden', tab !== 'register');
  loginError.textContent = '';
  registerError.textContent = '';
}

// Auth Handlers
async function handleLogin(e) {
  e.preventDefault();
  loginError.textContent = '';
  
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Login failed');
    }

    saveAuth(data.token, data.user);
    showApp();
    loadContacts();
    loginForm.reset();
  } catch (error) {
    loginError.textContent = error.message;
  }
}

async function handleRegister(e) {
  e.preventDefault();
  registerError.textContent = '';
  
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Registration failed');
    }

    saveAuth(data.token, data.user);
    showApp();
    loadContacts();
    registerForm.reset();
  } catch (error) {
    registerError.textContent = error.message;
  }
}

function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  token = null;
  currentUser = null;
  showAuth();
}

// Auth Helpers
function saveAuth(newToken, user) {
  token = newToken;
  currentUser = user;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function showAuth() {
  authSection.classList.remove('hidden');
  appSection.classList.add('hidden');
}

function showApp() {
  authSection.classList.add('hidden');
  appSection.classList.remove('hidden');
  userEmail.textContent = currentUser?.email || '';
}

// Contacts CRUD
async function loadContacts() {
  try {
    const response = await fetch(`${API_URL}/contacts`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.status === 401 || response.status === 403) {
      handleLogout();
      return;
    }

    const contacts = await response.json();
    renderContacts(contacts);
  } catch (error) {
    console.error('Failed to load contacts:', error);
  }
}

async function handleContactSubmit(e) {
  e.preventDefault();
  
  const contactData = {
    name: document.getElementById('contact-name').value,
    email: document.getElementById('contact-email').value || null,
    phone: document.getElementById('contact-phone').value || null,
    notes: document.getElementById('contact-notes').value || null
  };

  try {
    const url = editingContactId 
      ? `${API_URL}/contacts/${editingContactId}`
      : `${API_URL}/contacts`;
    
    const method = editingContactId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(contactData)
    });

    if (response.status === 401 || response.status === 403) {
      handleLogout();
      return;
    }

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to save contact');
    }

    contactForm.reset();
    cancelEdit();
    loadContacts();
  } catch (error) {
    console.error('Failed to save contact:', error);
    alert(error.message);
  }
}

async function deleteContact(id) {
  if (!confirm('Are you sure you want to delete this contact?')) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.status === 401 || response.status === 403) {
      handleLogout();
      return;
    }

    loadContacts();
  } catch (error) {
    console.error('Failed to delete contact:', error);
  }
}

function editContact(contact) {
  editingContactId = contact.id;
  document.getElementById('contact-id').value = contact.id;
  document.getElementById('contact-name').value = contact.name;
  document.getElementById('contact-email').value = contact.email || '';
  document.getElementById('contact-phone').value = contact.phone || '';
  document.getElementById('contact-notes').value = contact.notes || '';
  
  formTitle.textContent = 'Edit Contact';
  submitBtn.textContent = 'Update Contact';
  cancelBtn.classList.remove('hidden');
  
  // Scroll to form
  document.querySelector('.contact-form-section').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
  editingContactId = null;
  document.getElementById('contact-id').value = '';
  contactForm.reset();
  formTitle.textContent = 'Add New Contact';
  submitBtn.textContent = 'Add Contact';
  cancelBtn.classList.add('hidden');
}

// Render Contacts
function renderContacts(contacts) {
  if (contacts.length === 0) {
    contactsList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">👤</span>
        <p>No contacts yet. Add your first contact above!</p>
      </div>
    `;
    contactCount.textContent = '0 contacts';
    return;
  }

  contactCount.textContent = `${contacts.length} contact${contacts.length !== 1 ? 's' : ''}`;
  
  contactsList.innerHTML = contacts.map(contact => `
    <div class="contact-card" data-id="${contact.id}">
      <div class="contact-info">
        <div class="contact-name">${escapeHtml(contact.name)}</div>
        <div class="contact-details">
          ${contact.email ? `<span>📧 ${escapeHtml(contact.email)}</span>` : ''}
          ${contact.phone ? `<span>📱 ${escapeHtml(contact.phone)}</span>` : ''}
        </div>
        ${contact.notes ? `<div class="contact-notes">"${escapeHtml(contact.notes)}"</div>` : ''}
      </div>
      <div class="contact-actions">
        <button class="btn btn-ghost btn-sm" onclick='editContact(${JSON.stringify(contact).replace(/'/g, "&#39;")})'>Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteContact(${contact.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

// Utility
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
