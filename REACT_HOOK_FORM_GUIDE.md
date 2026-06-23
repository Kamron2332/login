# React Hook Form Guide

## Overview

React Hook Form is a performant, flexible form validation library with excellent TypeScript support. This project demonstrates how to use React Hook Form to build modern login and signup forms.

## Why React Hook Form?

- **Performance**: Minimizes re-renders by managing form state efficiently
- **Developer Experience**: Simple API with less boilerplate
- **Bundle Size**: Lightweight (~9KB minified)
- **Validation**: Built-in and custom validation rules
- **TypeScript Support**: Full type safety out of the box

## Core Concepts

### 1. useForm Hook

The `useForm` hook initializes the form and provides methods to manage it:

```typescript
const {
  register,        // Register input fields
  handleSubmit,    // Handle form submission
  formState: { errors }, // Access form errors
  watch,           // Watch form values
  setValue,        // Programmatically set values
  reset,           // Reset form to initial state
} = useForm<FormInputs>({
  defaultValues: {
    email: '',
    password: '',
  },
});
```

### 2. Registering Inputs

The `register` function connects inputs to React Hook Form:

```typescript
<input
  {...register('email', {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Invalid email address',
    },
  })}
/>
```

**Key Options:**
- `required`: Make field mandatory
- `minLength`/`maxLength`: Length validation
- `min`/`max`: Numeric validation
- `pattern`: Regex validation
- `validate`: Custom validation function

### 3. Error Handling

Access validation errors from formState:

```typescript
{errors.email && (
  <span className="error-message">
    {errors.email.message}
  </span>
)}
```

### 4. Form Submission

The `handleSubmit` wrapper validates before calling your submit handler:

```typescript
const onSubmit = (data: FormInputs) => {
  console.log('Valid form data:', data);
  // Send to API
};

<form onSubmit={handleSubmit(onSubmit)}>
```

### 5. Watching Values

Monitor form values in real-time:

```typescript
const password = watch('password');

// Use for dynamic validation
validate: (value) => value === password || 'Passwords do not match'
```

## Form Examples in This Project

### LoginForm Component

**Features:**
- Email validation with pattern matching
- Password minimum length requirement
- Error display for each field
- Form submission handling

### SignupForm Component

**Features:**
- Multi-field form layout
- Conditional validation (password match)
- Using `watch()` to compare passwords
- Form row layout for related fields

## Validation Patterns

### Email Validation
```typescript
pattern: {
  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
  message: 'Invalid email address',
}
```

### Password Requirements
```typescript
pattern: {
  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
  message: 'Must contain uppercase, lowercase, and number',
}
```

### Field Matching
```typescript
{
  validate: (value) => 
    value === watchedPassword || 'Passwords do not match'
}
```

## Best Practices

1. **Type Safety**: Always define interface for form inputs
```typescript
interface FormInputs {
  email: string;
  password: string;
}

const { register } = useForm<FormInputs>();
```

2. **Error Messages**: Provide user-friendly validation messages
3. **Performance**: Use `watch()` sparingly for better performance
4. **Accessibility**: Include proper labels and error associations
5. **Async Validation**: Validate against server endpoints

## Advanced Features

### Custom Validation
```typescript
{
  validate: async (value) => {
    const exists = await checkEmailExists(value);
    return !exists || 'Email already registered';
  }
}
```

### Form State Management
```typescript
const { isDirty, isSubmitting, isValid } = formState;

// Disable submit until form is valid
<button disabled={!isValid || isSubmitting}>
  Submit
</button>
```

### Manual Value Setting
```typescript
setValue('email', 'new@email.com');
```

## Integration with UI Libraries

React Hook Form works seamlessly with:
- Material-UI
- Chakra UI
- Ant Design
- Bootstrap

Simply spread the register props onto the input:
```typescript
<Input {...register('fieldName')} />
```

## Resources

- [Official Docs](https://react-hook-form.com/)
- [API Reference](https://react-hook-form.com/api)
- [Examples](https://react-hook-form.com/form-builder)

## Testing Your Forms

### Run the Project
```bash
npm install
npm run dev
```

Visit `http://localhost:5173` and test:
1. Submit empty form (should show validation errors)
2. Enter invalid email (should show email error)
3. Enter short password (should show length error)
4. Enter valid data (should accept form)
5. Switch between Login and Signup forms

## Next Steps

- Add backend API integration
- Implement custom error messages
- Add file upload validation
- Create reusable form components
- Add unit tests for validation logic
