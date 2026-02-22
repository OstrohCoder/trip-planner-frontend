import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api';
import { authStorage } from '../lib/authStorage';
import type { LoginRequest, RegisterRequest } from '../types';

// ─── useLogin ─────────────────────────────────────────────────────────────────
export function useLogin() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (auth) => {
      authStorage.save(auth);
      navigate('/trips');
    },
  });
}

// ─── useRegister ─────────────────────────────────────────────────────────────
export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: (auth) => {
      authStorage.save(auth);
      navigate('/trips');
    },
  });
}

// ─── useLogout ────────────────────────────────────────────────────────────────
export function useLogout() {
  const navigate = useNavigate();

  return () => {
    authStorage.clear();
    navigate('/login');
  };
}

// ─── useCurrentUser ───────────────────────────────────────────────────────────
export function useCurrentUser() {
  return authStorage.getUser();
}

export function useIsAuthenticated() {
  return authStorage.isAuthenticated();
}