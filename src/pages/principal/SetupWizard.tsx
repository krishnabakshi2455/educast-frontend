import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, ChevronRight } from 'lucide-react';
import { useSetupClasses, useTeachers, useAddTeacher, useStudents, useAddStudent, useClasses } from '@/hooks/useSchool';
import { useAssignTeacher, useRemoveAssignment } from '@/hooks/useClasses';
import { PageHeader } from '@/components/common/PageHeader';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { ClassItem, User } from '@/types';

const steps = ['Generate Classes', 'Add Teachers', 'Assign Teachers', 'Add Students'];

// ── Step 1 ──────────────────────────────────────────────────────────────────
const classSetupSchema = z.object({
  numberOfClasses: z.string().min(1, 'Required'),
  numberOfSections: z.string().min(1, 'Required'),
});
type ClassSetupForm = z.infer<typeof classSetupSchema>;

const Step1 = ({ onDone }: { onDone: (classes: ClassItem[]) => void }) => {
  const setup = useSetupClasses();
  const [generated, setGenerated] = useState<ClassItem[]>([]);
  const { register, handleSubmit, formState: { errors } } = useForm<ClassSetupForm>({
    resolver: zodResolver(classSetupSchema),
  });

  const onSubmit = (d: ClassSetupForm) =>
    setup.mutate(
      { numberOfClasses: parseInt(d.numberOfClasses, 10), numberOfSections: parseInt(d.numberOfSections, 10) },
      { onSuccess: (res) => { setGenerated(res); onDone(res); } }
    );

  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4">Generate Classes</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap gap-4 items-end mb-6">
        <Input label="Number of Classes" type="number" {...register('numberOfClasses')} error={errors.numberOfClasses?.message} placeholder="e.g. 10" className="w-44" />
        <Input label="Number of Sections" type="number" {...register('numberOfSections')} error={errors.numberOfSections?.message} placeholder="e.g. 4" className="w-44" />
        <Button type="submit" loading={setup.isPending}>Generate</Button>
      </form>
      {generated.length > 0 && (
        <>
          <p className="text-sm text-green-600 font-medium mb-3">✓ {generated.length} class-sections generated</p>
          <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-2">
            {generated.map(c => (
              <div key={c.id} className="bg-blue-50 border border-blue-200 rounded-lg p-2 text-center text-xs font-medium text-blue-700">
                {c.classNumber}-{c.section}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ── Step 2 ──────────────────────────────────────────────────────────────────
const teacherSchema = z.object({
  name: z.string().min(2, 'Min 2 chars'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 chars'),
});
type TeacherForm = z.infer<typeof teacherSchema>;

const Step2 = () => {
  const { data: teachers = [] } = useTeachers();
  const addTeacher = useAddTeacher();
  const [search, setSearch] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TeacherForm>({
    resolver: zodResolver(teacherSchema),
  });

  const filtered = (teachers as User[]).filter(
    t => t.name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4">Add Teachers</h3>
      <form onSubmit={handleSubmit((d) => addTeacher.mutate(d, { onSuccess: () => reset() }))} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Input label="Name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" {...register('password')} error={errors.password?.message} placeholder="Min 8 characters" />
        <div className="sm:col-span-3">
          <Button type="submit" loading={addTeacher.isPending}>Add Teacher</Button>
        </div>
      </form>
      <Input placeholder="Search teachers…" value={search} onChange={e => setSearch(e.target.value)} className="mb-3 max-w-xs" />
      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Name</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(t => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{t.name}</td>
                <td className="px-4 py-2 text-gray-500">{t.email}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={2} className="px-4 py-6 text-center text-gray-400">No teachers yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ── Step 3 ──────────────────────────────────────────────────────────────────
const assignSchema = z.object({
  classId: z.string().min(1, 'Required'),
  teacherId: z.string().min(1, 'Required'),
  subject: z.string().min(1, 'Required'),
});
type AssignForm = z.infer<typeof assignSchema>;

// interface AssignmentRow { id: string; teacherName: string; subject: string; classLabel: string; }

const Step3 = () => {
  const { data: teachers = [] } = useTeachers();
  const { data: classes = [], refetch: refetchClasses } = useClasses();
  const assign = useAssignTeacher();
  const remove = useRemoveAssignment();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AssignForm>({
    resolver: zodResolver(assignSchema),
  });

  // Derive assignments from classes data instead of local state
  const assignments = (classes as ClassItem[]).flatMap(c =>
    (c as any).teacherAssignments?.map((a: any) => ({
      id: a.id,
      teacherName: a.teacher?.name ?? '',
      subject: a.subject ?? '',
      classLabel: `${c.classNumber}-${c.section}`,
    })) ?? []
  );

  const onSubmit = (d: AssignForm) =>
    assign.mutate(d, {
      onSuccess: () => { reset(); refetchClasses(); }
    });

  const handleRemove = (id: string) =>
    remove.mutate(id, { onSuccess: () => refetchClasses() });

  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4">Assign Teachers to Classes</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Select label="Class" {...register('classId')} error={errors.classId?.message} placeholder="Select class"
          options={(classes as ClassItem[]).map(c => ({ value: c.id, label: `Class ${c.classNumber}-${c.section}` }))} />
        <Select label="Teacher" {...register('teacherId')} error={errors.teacherId?.message} placeholder="Select teacher"
          options={(teachers as User[]).map(t => ({ value: t.id, label: t.name }))} />
        <Input label="Subject" {...register('subject')} error={errors.subject?.message} placeholder="e.g. Mathematics" />
        <div className="sm:col-span-3">
          <Button type="submit" loading={assign.isPending}>Assign</Button>
        </div>
      </form>
      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Class', 'Teacher', 'Subject', ''].map((h, i) => (
                <th key={i} className="text-left px-4 py-2 text-xs font-medium text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {assignments.map(a => (
              <tr key={a.id}>
                <td className="px-4 py-2">{a.classLabel}</td>
                <td className="px-4 py-2">{a.teacherName}</td>
                <td className="px-4 py-2">{a.subject}</td>
                <td className="px-4 py-2">
                  <Button size="sm" variant="destructive"
                    onClick={() => handleRemove(a.id)}
                    className="h-7 text-xs px-2">Remove</Button>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-gray-400">No assignments yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ── Step 4 ──────────────────────────────────────────────────────────────────
const studentSchema = z.object({
  name: z.string().min(2, 'Min 2 chars'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 chars'),
  classId: z.string().min(1, 'Required'),
});
type StudentFormData = z.infer<typeof studentSchema>;

const Step4 = () => {
  const { data: classes = [] } = useClasses();
  const { data: students = [] } = useStudents();
  const addStudent = useAddStudent();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
  });

  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4">Add Students</h3>
      <form onSubmit={handleSubmit((d) => addStudent.mutate(d, { onSuccess: () => reset() }))} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Input label="Name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" {...register('password')} error={errors.password?.message} placeholder="Min 8 characters" />
        <Select label="Class" {...register('classId')} error={errors.classId?.message} placeholder="Select class"
          options={(classes as ClassItem[]).map(c => ({ value: c.id, label: `Class ${c.classNumber}-${c.section}` }))} />
        <div className="sm:col-span-2">
          <Button type="submit" loading={addStudent.isPending}>Add Student</Button>
        </div>
      </form>
      <p className="text-sm text-gray-500 mb-2">{(students as User[]).length} student(s) added</p>
      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Name</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {(students as User[]).map(s => (
              <tr key={s.id}>
                <td className="px-4 py-2 font-medium">{s.name}</td>
                <td className="px-4 py-2 text-gray-500">{s.email}</td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr><td colSpan={2} className="px-4 py-6 text-center text-gray-400">No students yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ── Wizard shell ─────────────────────────────────────────────────────────────
export const SetupWizard = () => {
  const [current, setCurrent] = useState(0);

  const stepComponents = [
    <Step1 key="step1" onDone={() => { }} />,
    <Step2 key="step2" />,
    <Step3 key="step3" />,
    <Step4 key="step4" />,
  ];

  return (
    <div>
      <PageHeader title="School Setup Wizard" description="Complete these steps to set up your school on EduCast" />

      {/* Stepper */}
      <div className="flex items-center mb-8 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center shrink-0">
            <button onClick={() => setCurrent(i)} className="flex items-center gap-2">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors',
                i < current ? 'bg-green-600 text-white'
                  : i === current ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
              )}>
                {i < current ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={cn(
                'text-sm font-medium hidden sm:inline',
                i === current ? 'text-gray-900' : 'text-gray-400'
              )}>{s}</span>
            </button>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-gray-300 mx-3" />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        {stepComponents[current]}
        <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
          <Button variant="outline" onClick={() => setCurrent(p => p - 1)} disabled={current === 0}>Previous</Button>
          <Button onClick={() => setCurrent(p => p + 1)} disabled={current === steps.length - 1}>Next Step</Button>
        </div>
      </div>
    </div>
  );
};
