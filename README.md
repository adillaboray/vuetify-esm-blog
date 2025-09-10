# Vuetify ESM Blog

A modern, single-page application built with Vue 3, Vuetify 3, and Vue Router, demonstrating authentication, route protection, and state management using ES modules without a build process.

## 🚀 Features

- **Modern Vue 3** - Built with Vue 3 Composition API
- **Vuetify 3** - Material Design components with dark theme
- **Vue Router** - Client-side routing with route guards
- **Authentication System** - Login/logout functionality with persistent sessions
- **Route Protection** - Protected admin routes with authentication checks
- **State Management** - Reactive authentication store
- **ES Modules** - No build process required, runs directly in modern browsers
- **Responsive Design** - Mobile-first approach with Vuetify's grid system

## 🛠️ Tech Stack

- **Frontend**: Vue 3.4.15
- **UI Framework**: Vuetify 3.9.7
- **Routing**: Vue Router 4.2.5
- **Icons**: Material Design Icons
- **Fonts**: Roboto (Google Fonts)
- **Module System**: ES Modules (ESM)

## 📁 Project Structure

```
vuetify-esm-blog/
├── index.html          # Main HTML file with import maps
├── app.js              # Root Vue component
├── router.js           # Vue Router configuration
├── components/         # Vue components
│   ├── Login.js        # Login page component
│   └── Admin.js        # Admin dashboard component
├── stores/             # State management
│   └── auth.js         # Authentication store
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser that supports ES modules
- A local web server (for CORS compliance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vuetify-esm-blog
   ```

2. **Start a local web server**
   
   Using Python:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   Using Node.js (http-server):
   ```bash
   npx http-server -p 8000
   ```
   
   Using PHP:
   ```bash
   php -S localhost:8000
   ```

3. **Open your browser**
   Navigate to `http://localhost:8000`

## 🔐 Authentication

The application includes a complete authentication system:

### Login Credentials
- **Username**: Any username (minimum 3 characters)
- **Password**: Any password (minimum 6 characters)

### Features
- Form validation with Vuetify rules
- Loading states and error handling
- Persistent sessions using localStorage
- Automatic route redirection based on auth status

## 🛣️ Routing

The application uses Vue Router with the following routes:

- `/` - Redirects to login page
- `/login` - Login page (guest only)
- `/admin` - Admin dashboard (authenticated users only)

### Route Guards
- **Authentication Guard**: Protects admin routes
- **Guest Guard**: Redirects authenticated users away from login
- **Automatic Initialization**: Checks stored authentication on app load

## 🎨 UI Components

### Login Page
- Modern card-based design
- Form validation with real-time feedback
- Password visibility toggle
- Loading states and error alerts
- Responsive layout

### Admin Dashboard
- App bar with user menu
- User information display
- Security status indicators
- Feature showcase with chips
- Logout functionality

## 🔧 Configuration

### Import Maps
The application uses import maps to load dependencies from CDN:

```html
<script type="importmap">
{
  "imports": {
    "vue": "https://cdn.jsdelivr.net/npm/vue@3.4.15/dist/vue.esm-browser.js",
    "vuetify": "https://cdn.jsdelivr.net/npm/vuetify@3.4.8/dist/vuetify.esm.js",
    "vue-router": "https://cdn.jsdelivr.net/npm/vue-router@4.2.5/dist/vue-router.esm-browser.js",
    "@vue/devtools-api": "https://cdn.jsdelivr.net/npm/@vue/devtools-api@6.5.1/lib/esm/index.js"
  }
}
</script>
```

### Theme Configuration
- **Default Theme**: Dark theme
- **Primary Color**: Vuetify default
- **Typography**: Roboto font family

## 📦 Architecture

### State Management
The authentication state is managed using Vue 3's Composition API:

```javascript
// stores/auth.js
export const authStore = {
  user: ref(null),
  token: ref(null),
  isAuthenticated: computed(() => {
    return isInitialized.value && !!token.value && !!user.value
  }),
  // ... other methods
}
```

### Component Structure
- **Login.js**: Handles user authentication
- **Admin.js**: Protected dashboard with user information
- **app.js**: Root component with router view

## 🔒 Security Features

- **Route Protection**: Guards prevent unauthorized access
- **Session Persistence**: Authentication state survives page reloads
- **Form Validation**: Client-side validation for user inputs
- **Error Handling**: Graceful error handling for network issues

## 🌐 Browser Compatibility

This application requires a modern browser with ES module support:

- Chrome 61+
- Firefox 60+
- Safari 10.1+
- Edge 16+

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Development

### Adding New Components
1. Create a new `.js` file in the `components/` directory
2. Export a Vue component using the Composition API
3. Import and register the component in `router.js`

### Adding New Routes
1. Add route configuration to `router.js`
2. Create corresponding component
3. Add route guards if needed

### Styling
- Use Vuetify components for consistent Material Design
- Custom styles can be added via CSS classes
- The dark theme is applied globally

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Acknowledgments

- [Vue.js](https://vuejs.org/) - Progressive JavaScript framework
- [Vuetify](https://vuetifyjs.com/) - Material Design component framework
- [Vue Router](https://router.vuejs.org/) - Official router for Vue.js
- [Material Design Icons](https://materialdesignicons.com/) - Icon library

---

**Note**: This application is designed to run without a build process, making it perfect for learning, prototyping, or simple deployments. For production applications, consider using a build tool like Vite or Webpack for optimization.
