import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X, Image, Video, FileText } from 'lucide-react';
import { useUploadContent } from '@/hooks/useContent';
import { useClasses } from '@/hooks/useSchool';
import { PageHeader } from '@/components/common/PageHeader';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { ClassItem } from '@/types';

const schema = z.object({
  title: z.string().min(1, 'Required'),
  description: z.string().optional(),
  subject: z.string().min(1, 'Required'),
  classId: z.string().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  rotationDuration: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const fileIcon = (file: File) => {
  if (file.type.startsWith('image/')) return <Image className="w-4 h-4 text-blue-500" />;
  if (file.type.startsWith('video/')) return <Video className="w-4 h-4 text-purple-500" />;
  return <FileText className="w-4 h-4 text-gray-500" />;
};

export const UploadContent = () => {
  const upload = useUploadContent();
  const { data: classes = [] } = useClasses();
  const [droppedFile, setDroppedFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setDroppedFile(file);
  }, []);

  const onSubmit = (data: FormData) => {
    if (!droppedFile) return;
    upload.mutate({ ...data, file: droppedFile }, {
      onSuccess: () => { reset(); setDroppedFile(null); }
    });
  };

  return (
    <div>
      <PageHeader title="Upload Content" description="Share educational materials with your class" />
      <div className="max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Drop zone */}
          <div
            onDrop={onDrop}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onClick={() => !droppedFile && document.getElementById('file-input')?.click()}
            className={cn(
              'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors',
              dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            )}
          >
            {droppedFile ? (
              <div className="flex items-center justify-center gap-3">
                {fileIcon(droppedFile)}
                <span className="text-sm font-medium text-gray-700">{droppedFile.name}</span>
                <button type="button" onClick={e => { e.stopPropagation(); setDroppedFile(null); }} className="text-gray-400 hover:text-red-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-600">Drag & drop a file here, or <span className="text-blue-600">browse</span></p>
                <p className="text-xs text-gray-400 mt-1">Images, Videos, PDFs, Documents</p>
              </>
            )}
          </div>
          <input id="file-input" type="file" className="hidden" accept="image/*,video/*,.pdf,.doc,.docx" onChange={e => e.target.files?.[0] && setDroppedFile(e.target.files[0])} />

          <Input label="Title *" {...register('title')} error={errors.title?.message} placeholder="Lesson: Introduction to Algebra" />
          <Textarea label="Description" {...register('description')} placeholder="Brief description of this content..." />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Subject *" {...register('subject')} error={errors.subject?.message} placeholder="Mathematics" />
            <Select
              label="Class (optional)"
              {...register('classId')}
              placeholder="All classes"
              options={(classes as ClassItem[]).map(c => ({ value: c.id, label: `Class ${c.classNumber}-${c.section}` }))}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Start Time" type="datetime-local" {...register('startTime')} />
            <Input label="End Time" type="datetime-local" {...register('endTime')} />
            <Input label="Rotation (seconds)" type="number" {...register('rotationDuration')} placeholder="e.g. 30" />
          </div>

          <Button type="submit" loading={upload.isPending} disabled={!droppedFile} className="w-full">
            <Upload className="w-4 h-4" /> Upload Content
          </Button>
        </form>
      </div>
    </div>
  );
};
