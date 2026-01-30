# Contacts Manager - Frontend

A simple, clean vanilla JavaScript frontend for the Contacts Management API.

## Features

- User registration and login
- Create, view, edit, and delete contacts
- Responsive design
- Modern dark theme UI
- Token-based authentication

## Tech Stack

- **HTML5**
- **CSS3** (Custom Properties, Flexbox, Grid)
- **Vanilla JavaScript** (ES6+)
- **Font**: Outfit (Google Fonts)

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- The backend API running (see backend repository)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd contacts-frontend
   ```

2. Make sure the backend is running on `http://localhost:3000`

3. Open `index.html` in your browser:
   
   **Option A - Using Live Server (Recommended)**
   
   If you have VS Code with Live Server extension:
   - Right-click on `index.html`
   - Select "Open with Live Server"
   
   **Option B - Using Python's HTTP Server**
   ```bash
   # Python 3
   python -m http.server 5500
   
   # Then open http://localhost:5500 in your browser
   ```
   
   **Option C - Using Node's http-server**
   ```bash
   npx http-server -p 5500
   
   # Then open http://localhost:5500 in your browser
   ```
   
   **Option D - Direct File Opening**
   
   Simply double-click `index.html` to open it in your default browser.
   
   > Note: Some browsers may restrict API calls from `file://` URLs due to CORS. If you experience issues, use one of the server options above.

## Configuration

The API URL is configured in `app.js`:

```javascript
const API_URL = 'http://localhost:3000/api';
```

If your backend runs on a different port or URL, update this value.

## Project Structure

```
contacts-frontend/
├── index.html    # Main HTML file
├── styles.css    # All styles
├── app.js        # Application logic
└── README.md     # This file
```

## Usage

1. **Register**: Create a new account with email and password
2. **Login**: Sign in with your credentials
3. **Add Contact**: Fill in the form and click "Add Contact"
4. **Edit Contact**: Click "Edit" on any contact to modify it
5. **Delete Contact**: Click "Delete" to remove a contact

## Screenshots

The application features:
- A clean login/registration interface
- A contacts dashboard with add/edit form
- Responsive card-based contact list
- Modern dark theme with purple accents

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC
