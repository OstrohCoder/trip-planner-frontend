import { AuthCard, LoginForm }  from '../components/Auth';
import { useLogin }             from '../hooks/useAuth';

export default function LoginPage() {
  const mutation = useLogin(); // navigate і onSuccess вже всередині хука

  function handleSubmit(email: string, password: string) {
    mutation.mutate({ email, password });
  }

  const serverError = mutation.isError
    ? (mutation.error instanceof Error ? mutation.error.message : 'Something went wrong.')
    : undefined;

  return (
    <AuthCard>
      <LoginForm
        onSubmit={handleSubmit}
        isLoading={mutation.isPending}
        serverError={serverError}
      />
    </AuthCard>
  );
}