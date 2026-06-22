import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

export function useLoginPrincipal() {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ schoolCode, email, password }: { schoolCode: string; email: string; password: string }) =>
      authService.loginPrincipal(schoolCode, email, password),
    onSuccess: ({ data }) => {
      if (data.data) {
        const { user, school, accessToken, refreshToken } = data.data;
        setAuth(user, school, accessToken, refreshToken);
        navigate('/dashboard/principal');
      }
    },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Login failed'),
  });
}

export function useLoginTeacher() {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ schoolCode, email, password }: { schoolCode: string; email: string; password: string }) =>
      authService.loginTeacher(schoolCode, email, password),
    onSuccess: ({ data }) => {
      if (data.data) {
        const { user, school, accessToken, refreshToken } = data.data;
        setAuth(user, school, accessToken, refreshToken);
        navigate('/dashboard/teacher');
      }
    },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Login failed'),
  });
}

export function useLoginStudent() {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ schoolCode, email, password, classNumber, section }: {
      schoolCode: string; email: string; password: string; classNumber: number; section: string;
    }) => authService.loginStudent(schoolCode, email, password, classNumber, section),
    onSuccess: ({ data }) => {
      if (data.data) {
        const { user, school, accessToken, refreshToken } = data.data;
        setAuth(user, school, accessToken, refreshToken);
        navigate('/dashboard/student');
      }
    },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Login failed'),
  });
}

export function useLogout() {
  const { logout, refreshToken } = useAuthStore();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: () => authService.logout(refreshToken ?? ''),
    onSettled: () => { logout(); navigate('/login'); },
  });
}
