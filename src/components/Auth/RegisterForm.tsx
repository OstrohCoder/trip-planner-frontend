import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthField }        from './AuthField';
import { AuthSubmitButton } from './AuthSubmitButton';

interface RegisterFormProps {
  onSubmit: (name: string, email: string, password: string) => void;
  isLoading: boolean;
  serverError?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

function validate(name: string, email: string, password: string): FormErrors {
  const errors: FormErrors = {};
  if (!name.trim()) {
    errors.name = 'Name is required.';
  }
  if (!email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function RegisterForm({ onSubmit, isLoading, serverError }: RegisterFormProps) {
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState<FormErrors>({});
  const [touched, setTouched]   = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);

    const errs = validate(name, email, password);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    onSubmit(name.trim(), email.trim(), password);
  }

  function handleNameChange(v: string) {
    setName(v);
    if (touched) setErrors(validate(v, email, password));
  }
  function handleEmailChange(v: string) {
    setEmail(v);
    if (touched) setErrors(validate(name, v, password));
  }
  function handlePasswordChange(v: string) {
    setPassword(v);
    if (touched) setErrors(validate(name, email, v));
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="mb-1">
        <h2 className="text-xl font-bold text-stone-100 tracking-tight">Create an account</h2>
        <p className="text-stone-500 text-sm mt-1">Start planning your adventures.</p>
      </div>

      {serverError && (
        <div className="bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3 text-sm text-red-400">
          {serverError}
        </div>
      )}

      <AuthField
        label="Name"
        type="text"
        value={name}
        onChange={handleNameChange}
        placeholder="Your name"
        autoComplete="name"
        error={errors.name}
      />

      <AuthField
        label="Email"
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
      />

      <AuthField
        label="Password"
        type="password"
        value={password}
        onChange={handlePasswordChange}
        placeholder="••••••••"
        autoComplete="new-password"
        error={errors.password}
      />

      <AuthSubmitButton
        label="Create account"
        isLoading={isLoading}
        loadingLabel="Creating account…"
      />

      <p className="text-center text-sm text-stone-600">
        Already have an account?{' '}
        <Link
          to="/login"
          className="text-amber-400 hover:text-amber-300 transition-colors font-medium"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}