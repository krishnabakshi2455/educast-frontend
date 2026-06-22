import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Radio, Copy, Download, CheckCircle, ArrowLeft } from 'lucide-react';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  schoolName: z.string().min(2),
  schoolAddress: z.string().optional(),
  schoolPhone: z.string().optional(),
  schoolEmail: z.string().email().optional().or(z.literal('')),
});
type FormData = z.infer<typeof schema>;

export const CreateSchool = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [schoolCode, setSchoolCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const register_ = useMutation({
    mutationFn: (data: FormData) => authService.registerSchool(data),
    onSuccess: ({ data }) => {
      if (data.data) {
        const { user, school, accessToken, refreshToken } = data.data;
        setAuth(user, school, accessToken, refreshToken);
        setSchoolCode(school.schoolCode);
      }
    },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Registration failed'),
  });

  const copy = async () => {
    if (!schoolCode) return;
    await navigator.clipboard.writeText(schoolCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    if (!schoolCode) return;
    const a = document.createElement('a');
    a.href = `data:text/plain;charset=utf-8,EduCast School Code: ${schoolCode}`;
    a.download = 'school-code.txt';
    a.click();
  };

  if (schoolCode) {
    return (
      <div className="min-h-screen bg-linear-to-br from-green-50 to-blue-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">School Created!</h2>
          <p className="text-gray-500 mb-6">Save your school code. You'll need it to log in.</p>
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <p className="text-xs text-gray-500 mb-1">Your School Code</p>
            <p className="text-3xl font-mono font-bold text-blue-600 tracking-widest">{schoolCode}</p>
          </div>
          <div className="flex gap-3 mb-6">
            <Button variant="outline" className="flex-1" onClick={copy}>
              <Copy className="w-4 h-4" />
              {copied ? 'Copied!' : 'Copy Code'}
            </Button>
            <Button variant="outline" className="flex-1" onClick={download}>
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
          <Button className="w-full" onClick={() => navigate('/dashboard/principal')}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full">
        <button onClick={() => navigate('/onboarding')} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Create Your School</h1>
        </div>
        <form onSubmit={handleSubmit((d) => register_.mutate(d))} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Your Name" {...register('name')} error={errors.name?.message} placeholder="John Doe" />
            <Input label="Your Email" type="email" {...register('email')} error={errors.email?.message} placeholder="you@example.com" />
          </div>
          <Input label="Password" type="password" {...register('password')} error={errors.password?.message} placeholder="Min 6 characters" />
          <hr className="my-2" />
          <Input label="School Name" {...register('schoolName')} error={errors.schoolName?.message} placeholder="Springfield High School" />
          <Input label="School Address (optional)" {...register('schoolAddress')} placeholder="123 School Street" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="School Phone (optional)" {...register('schoolPhone')} placeholder="+91 98765 43210" />
            <Input label="School Email (optional)" type="email" {...register('schoolEmail')} placeholder="school@example.com" />
          </div>
          <Button type="submit" className="w-full" loading={register_.isPending}>
            Create School
          </Button>
        </form>
      </div>
    </div>
  );
};
