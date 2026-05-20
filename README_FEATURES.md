# ContactSphere Pro - Modern Contact Management Dashboard

A professional, production-ready Contact Management Dashboard built with **React.js + Vite**, featuring a beautiful modern UI with animations, dark mode, and responsive design.

## 🚀 Features

### Core Features

- ✅ **Dashboard** with statistics (Total Contacts, Active, Inactive, Recently Added)
- ✅ **Contact Management** - Create, Read, Update, Delete (CRUD) operations
- ✅ **Smart Search** - Instant search with debouncing by name and email
- ✅ **Advanced Filtering** - Filter by status (All, Active, Inactive)
- ✅ **Sorting** - Sort by Name, Company, and Created Date
- ✅ **Pagination** - 10 items per page with navigation
- ✅ **CSV Export** - Export all contacts to CSV format
- ✅ **Responsive Design** - Mobile-first approach with adaptive layouts
- ✅ **Dark Mode** - Toggle between light and dark themes (saved to localStorage)

### UI/UX Features

- 🎨 **Modern Design** - Glassmorphism, gradients, and smooth shadows
- 🎬 **Smooth Animations** - Framer Motion animations on all interactions
- 📱 **Mobile Navigation** - Floating menu for easy mobile access
- 🎯 **Toast Notifications** - Real-time feedback with Sonner
- ⌨️ **Keyboard Accessible** - Full keyboard navigation support
- 🖼️ **Avatar Initials** - Auto-generated avatars with color coding
- 🔔 **Form Validation** - Real-time validation with error messages
- 📋 **Empty States** - Beautiful empty state screens

### Indian Contact Data

Pre-loaded with realistic Indian dummy data:

- 12 sample contacts
- Indian company names (TCS, Infosys, Wipro, Zoho, etc.)
- Indian phone number format validation
- Indian names and email addresses

## 📋 Tech Stack

- **Frontend**: React 19.2.6
- **Build Tool**: Vite 8.0.12
- **Styling**: Tailwind CSS 3.4.1
- **Animations**: Framer Motion 10.16.4
- **API Client**: Axios 1.6.2
- **Routing**: React Router DOM 6.22.0
- **Notifications**: Sonner 1.2.0
- **Icons**: Lucide React 0.368.0
- **Backend**: JSON Server 0.17.4
- **JavaScript**: ES6+ (No TypeScript)

## 📁 Project Structure

```
src/
├── assets/              # Images and static files
├── components/
│   ├── common/         # Reusable components (EmptyState, Pagination, etc.)
│   ├── contacts/       # Contact-related components (Table, Form, etc.)
│   ├── dashboard/      # Dashboard components (StatsCard, etc.)
│   ├── layout/         # Layout components (Navbar, Sidebar)
│   └── ui/             # UI components (Button, Modal, Loader, etc.)
├── context/            # React Context (Contacts, Theme)
├── data/               # Dummy data and initial data
├── hooks/              # Custom hooks (useContacts, useTheme, etc.)
├── pages/              # Page components (Dashboard, Contacts, NotFound)
├── routes/             # Route configuration
├── services/           # API services (Axios calls)
├── utils/              # Helper functions and utilities
├── App.jsx             # Root component
└── main.jsx            # Entry point
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn

### Installation

1. **Clone/Navigate to project directory:**

```bash
cd contactsphere-pro-main
```

2. **Install dependencies:**

```bash
npm install --legacy-peer-deps
```

3. **Create `.env` file (optional):**

```
VITE_API_URL=http://localhost:3001
```

## 🚀 Running the Application

### Start Both Servers (Recommended)

```bash
npm run start
```

This runs both the dev server and JSON Server concurrently.

### Start Servers Separately

**Terminal 1 - JSON Server (Backend):**

```bash
npm run server
```

Runs on `http://localhost:3001`

**Terminal 2 - Vite Dev Server (Frontend):**

```bash
npm run dev
```

Runs on `http://localhost:5174`

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 Usage Guide

### Dashboard

- View statistics and overview
- See total contacts, active/inactive counts
- Quick tips and getting started guides

### Contacts Page

1. **Search** - Type to search by name or email (debounced)
2. **Filter** - Click tabs to filter by status
3. **Sort** - Click column headers to sort
4. **Add Contact** - Click "+ Add Contact" button to open form
5. **Edit** - Click edit icon to modify a contact
6. **Delete** - Click delete icon with confirmation
7. **View Details** - Click view icon for full details
8. **Export** - Download all contacts as CSV

### Contact Form

- **Validation**:
  - First Name & Last Name (required)
  - Email (required, must be valid format)
  - Phone (required, 10 digits, Indian format)
  - Company (required)
  - Status (Active/Inactive dropdown)

### Navigation

- **Desktop**: Use sidebar for navigation
- **Mobile**: Use floating menu button (bottom right)
- **Theme**: Toggle dark/light mode with sun/moon icon

## 🎨 Design Features

### Colors & Theme

- **Primary**: Blue gradient (#0084c7 to #0369a1)
- **Secondary**: Purple gradient (#9333ea to #7e22ce)
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Neutral**: Slate gray spectrum

### Typography

- Font: Inter (Google Fonts)
- Headings: Bold weights (600-800)
- Body: Regular/Medium weights (400-500)

### Spacing & Layout

- Mobile-first responsive design
- 4px base spacing unit
- Max-width: 7xl (80rem) for content
- Sidebar: 16rem (64px) on desktop

## 🔧 API Endpoints

JSON Server provides RESTful API:

```
GET    http://localhost:3001/contacts
GET    http://localhost:3001/contacts/:id
POST   http://localhost:3001/contacts
PUT    http://localhost:3001/contacts/:id
DELETE http://localhost:3001/contacts/:id
```

## 📊 Contact Data Schema

```javascript
{
  id: number,
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  company: string,
  status: "Active" | "Inactive",
  createdDate: string (YYYY-MM-DD)
}
```

## 🎬 Animation Details

- **Page Transitions**: Fade and slide-up animations
- **Card Hover**: Lift effect with shadow enhancement
- **Button Clicks**: Scale animation on tap
- **Modal**: Scale + fade animation with backdrop
- **Sidebar**: Slide-in animation on mobile
- **Form Inputs**: Staggered animation on mount
- **Loading States**: Smooth pulse and spin animations

## 🌙 Dark Mode

- Auto-detects system preference on first visit
- Toggle with sun/moon icon in navbar
- Smooth color transition (300ms)
- Persisted to localStorage as 'theme'

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

Desktop layout includes:

- Fixed sidebar navigation
- Full-width content area
- Table layout for contacts

Mobile layout includes:

- Hamburger menu (floating button)
- Card layout for contacts
- Optimized padding and spacing

## 🔍 Key Utilities

### Helpers (`src/utils/helpers.js`)

- `formatDate()` - Format dates to readable format
- `getInitials()` - Get initials from names
- `getAvatarColor()` - Generate consistent avatar colors
- `validateEmail()` - Email validation
- `validatePhone()` - Indian phone validation
- `debounce()` - Debounce function calls
- `exportToCSV()` - Export contacts to CSV
- And more...

### Hooks

- `useContacts()` - Contacts context hook
- `useTheme()` - Theme context hook
- `useAsync()` - Async operations hook

## 🎯 Performance Optimizations

- ✅ Lazy loading with React Router
- ✅ Memoization with useMemo
- ✅ Debounced search (300ms)
- ✅ Skeleton loading states
- ✅ Optimized re-renders
- ✅ CSS-in-JS with Tailwind (utility-first)
- ✅ Dynamic imports for pages

## 🚢 Deployment

### Deploy to Vercel

```bash
npm run build
# Then connect GitHub repo to Vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag & drop 'dist' folder to Netlify
```

### Environment Variables

```
VITE_API_URL=<your-backend-api-url>
```

## 🐛 Troubleshooting

### Port 3001 already in use

```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3001
kill -9 <PID>
```

### Port 5173/5174 already in use

Vite will automatically try the next available port.

### API Connection Issues

- Ensure JSON Server is running on `http://localhost:3001`
- Check network tab in browser DevTools
- Verify `db.json` file exists in project root

### Dark mode not persisting

- Check browser localStorage permissions
- Clear browser cache and reload

## 📚 Component Documentation

### StatsCard

Displays statistics with icon and value

```jsx
<StatsCard icon={Users} title="Total" value={42} color="blue" />
```

### Modal

Reusable modal with animations

```jsx
<Modal isOpen={isOpen} onClose={close} title="Title">
  Content here
</Modal>
```

### ContactForm

Form component with validation

```jsx
<ContactForm contact={data} onSubmit={handleSubmit} />
```

### Pagination

Advanced pagination with page navigation

```jsx
<Pagination currentPage={1} totalPages={10} onPageChange={setPage} />
```

## 🤝 Contributing

This is a portfolio project. For improvements:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

MIT License - Feel free to use this project for personal and commercial purposes.

## 👨‍💻 About

Built as a professional contact management solution with:

- Production-ready code quality
- Modern React practices
- Beautiful UI/UX design
- Full CRUD operations
- Responsive design
- Dark mode support
- Smooth animations

Perfect for:

- Portfolio projects
- Internship applications
- SaaS product inspiration
- Learning React + Vite
- Contact management systems

## 🌟 Future Enhancements

- [ ] Authentication & authorization
- [ ] Role-based access control
- [ ] Advanced filtering options
- [ ] Bulk operations
- [ ] Import from CSV
- [ ] Email/SMS integration
- [ ] Contact groups
- [ ] Activity timeline
- [ ] Advanced search filters
- [ ] Data analytics dashboard

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review component documentation
3. Check browser console for errors
4. Verify all dependencies are installed

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

**Version**: 1.0.0  
**Last Updated**: May 2026
