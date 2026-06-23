# React Hook Form Login Project

A modern, fully-featured login and signup form project built with React, Vite, TypeScript, and React Hook Form.

## Features

✨ **Modern Design**
- Clean, responsive UI with gradient background
- Smooth animations and transitions
- Mobile-friendly layout
- Professional styling

🎯 **React Hook Form Integration**
- Client-side validation
- Type-safe form handling
- Real-time error display
- Efficient re-render management

🔐 **Form Validation**
- Email pattern validation
- Password strength requirements
- Password confirmation matching
- Custom error messages

📱 **Responsive Layout**
- Works on desktop and mobile
- Two-column layout on large screens
- Single column on smaller screens
- Adaptive form sizing

## Getting Started

### Prerequisites
- Node.js (16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5173
```

## Project Structure

```
src/
├── components/
│   ├── LoginForm.tsx      # Login form with validation
│   ├── SignupForm.tsx     # Signup form with multi-field validation
├── styles/
│   ├── Form.css           # Form component styles
├── App.tsx                # Main app with form switching
├── App.css                # App layout styles
├── main.tsx               # Entry point
└── index.css              # Global styles

REACT_HOOK_FORM_GUIDE.md   # Comprehensive React Hook Form guide
```

## Learning React Hook Form

This project demonstrates:

### LoginForm
- Basic form setup with `useForm`
- Input registration with `register()`
- Email and password validation
- Error display with `formState.errors`
- Form submission handling

### SignupForm
- Multi-field form layout
- Using `watch()` to monitor password field
- Custom validation for password matching
- Complex validation rules
- Conditional error messages

## Key Technologies

- **React 19**: UI library
- **Vite**: Fast build tool
- **TypeScript**: Type safety
- **React Hook Form**: Form management
- **CSS3**: Modern styling with gradients and animations

## Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm lint
```

## Form Validation Rules

### Email
- Required field
- Must match email pattern
- Example: `user@example.com`

### Password (Login)
- Minimum 6 characters
- Required field

### Password (Signup)
- Minimum 8 characters
- Must contain uppercase letter
- Must contain lowercase letter
- Must contain number
- Required field

### Password Confirmation
- Must match password field
- Required field

## Customization

### Modify Validation Rules
Edit `src/components/LoginForm.tsx` or `src/components/SignupForm.tsx`:

```typescript
{...register('email', {
  required: 'Email is required',
  pattern: {
    value: /your-custom-pattern/,
    message: 'Your custom error message',
  },
})}
```

### Change Styling
Update `src/styles/Form.css` to customize:
- Colors (modify CSS variables in `:root`)
- Spacing and sizing
- Animations
- Responsive breakpoints

### Switch Form Theme
Edit `src/App.css` to adjust:
- Background gradient
- Layout spacing
- Information section styling

## Form Submission

Currently, form submissions log data to the console. To integrate with a backend:

1. In `LoginForm.tsx` or `SignupForm.tsx`, modify `onSubmit`:

```typescript
const onSubmit = async (data: LoginFormInputs) => {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    // Handle response
  } catch (error) {
    console.error('Form submission failed:', error);
  }
};
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Resources

- [React Hook Form Documentation](https://react-hook-form.com/)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## Notes

- See `REACT_HOOK_FORM_GUIDE.md` for detailed React Hook Form concepts
- Forms are client-side only (no backend integration by default)
- All data is logged to console on submission
- This is an educational project demonstrating form handling best practices

## License

MIT

## Support

For issues or questions about React Hook Form, visit the [official documentation](https://react-hook-form.com/).
