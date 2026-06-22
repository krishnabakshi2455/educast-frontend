import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Radio, ArrowLeft } from 'lucide-react';
import { useLoginPrincipal, useLoginTeacher, useLoginStudent } from '@/hooks/useAuth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Tab = 'PRINCIPAL' | 'TEACHER' | 'STUDENT';

const baseSchema = z.object({
  schoolCode: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Required'),
});

type BaseForm = z.infer<typeof baseSchema>;

const BaseLoginForm = ({ role }: { role: 'PRINCIPAL' | 'TEACHER' }) => {
  const loginP = useLoginPrincipal();
  const loginT = useLoginTeacher();
  const mutation = role === 'PRINCIPAL' ? loginP : loginT;
  const { register, handleSubmit, formState: { errors } } = useForm<BaseForm>({
    resolver: zodResolver(baseSchema),
  });
  return (
    <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
      <Input label="School Code" {...register('schoolCode')} error={errors.schoolCode?.message} placeholder="e.g. SCH-XXXX" />
      <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
      <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
      <Button type="submit" className="w-full" loading={mutation.isPending}>
        Sign in as {role === 'PRINCIPAL' ? 'Principal' : 'Teacher'}
      </Button>
    </form>
  );
};

const studentSchema = z.object({
  schoolCode: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Required'),
  classNumber: z.string().min(1, 'Required'),
  section: z.string().min(1, 'Required'),
});
type StudentForm = z.infer<typeof studentSchema>;

const StudentLoginForm = () => {
  const login = useLoginStudent();
  const { register, handleSubmit, formState: { errors } } = useForm<StudentForm>({
    resolver: zodResolver(studentSchema),
  });
  const onSubmit = (d: StudentForm) =>
    login.mutate({ ...d, classNumber: parseInt(d.classNumber, 10) });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="School Code" {...register('schoolCode')} error={errors.schoolCode?.message} />
      <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
      <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
      <div className="grid grid-cols-2 gap-3">
        <Input label="Class Number" type="number" {...register('classNumber')} error={errors.classNumber?.message} placeholder="e.g. 10" />
        <Input label="Section" {...register('section')} error={errors.section?.message} placeholder="e.g. A" />
      </div>
      <Button type="submit" className="w-full" loading={login.isPending}>Sign in as Student</Button>
    </form>
  );
};

export const Login = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('PRINCIPAL');
  const tabs: { key: Tab; label: string }[] = [
    { key: 'PRINCIPAL', label: 'Principal' },
    { key: 'TEACHER', label: 'Teacher' },
    { key: 'STUDENT', label: 'Student' },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <button onClick={() => navigate('/onboarding')} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Sign In to EduCast</h1>
        </div>
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cn(
                'flex-1 text-sm py-1.5 rounded-md font-medium transition-colors',
                tab === key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === 'STUDENT' ? <StudentLoginForm /> : <BaseLoginForm role={tab} />}
      </div>
    </div>
  );
};
