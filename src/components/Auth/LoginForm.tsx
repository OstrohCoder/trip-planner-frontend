import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthField }        from './AuthField';
import { AuthSubmitButton } from './AuthSubmitButton';

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void;
  isLoading: boolean;
  serverError?: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

function validate(email: string, password: string): FormErrors {
  const errors: FormErrors = {};
  if (!email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Password is required.';
  }
  return errors;
}

export function LoginForm({ onSubmit, isLoading, serverError }: LoginFormProps) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState<FormErrors>({});
  const [touched, setTouched]   = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);

    const errs = validate(email, password);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    onSubmit(email.trim(), password);
  }

  // Re-validate on change once user has attempted submit
  function handleEmailChange(v: string) {
    setEmail(v);
    if (touched) setErrors(validate(v, password));
  }
  function handlePasswordChange(v: string) {
    setPassword(v);
    if (touched) setErrors(validate(email, v));
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      {/* Heading */}
      <div className="mb-1">
        <h2 className="text-xl font-bold text-stone-100 tracking-tight">Welcome back</h2>
        <p className="text-stone-500 text-sm mt-1">Sign in to continue planning.</p>
      </div>

      {/* Server error */}
      {serverError && (
        <div className="bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3 text-sm text-red-400">
          {serverError}
        </div>
      )}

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
        autoComplete="current-password"
        error={errors.password}
      />

      <AuthSubmitButton
        label="Sign in"
        isLoading={isLoading}
        loadingLabel="Signing in…"
      />

      {/* Register link */}
      <p className="text-center text-sm text-stone-600">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="text-amber-400 hover:text-amber-300 transition-colors font-medium"
        >
          Create one
        </Link>
      </p>
    </form>
  );
}