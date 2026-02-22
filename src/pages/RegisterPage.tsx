import { AuthCard, RegisterForm }  from '../components/Auth';
import { useRegister }             from '../hooks/useAuth';

export default function RegisterPage() {
  const mutation = useRegister();

  function handleSubmit(name: string, email: string, password: string) {
    mutation.mutate({ name, email, password });
  }

  const serverError = mutation.isError
    ? (mutation.error instanceof Error ? mutation.error.message : 'Something went wrong.')
    : undefined;

  return (
    <AuthCard>
      <RegisterForm
        onSubmit={handleSubmit}
        isLoading={mutation.isPending}
        serverError={serverError}
      />
    </AuthCard>
  );
}