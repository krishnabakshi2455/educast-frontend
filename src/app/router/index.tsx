import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

import { PublicOnlyRoute, RoleProtectedRoute } from './ProtectedRoute';
import { DashboardLayout } from '@/app/layouts/DashboardLayout';

import { OnboardingChoice } from '@/pages/onboarding/OnboardingChoice';
import { CreateSchool } from '@/pages/onboarding/CreateSchool';
import { Login } from '@/pages/auth/Login';

import { PrincipalDashboard } from '@/pages/principal/PrincipalDashboard';
import { SetupWizard } from '@/pages/principal/SetupWizard';
import { ContentApproval } from '@/pages/principal/ContentApproval';

import { TeacherDashboard } from '@/pages/teacher/TeacherDashboard';
import { MyClasses } from '@/pages/teacher/MyClasses';
import { UploadContent } from '@/pages/teacher/UploadContent';
import { MyContent } from '@/pages/teacher/MyContent';

import { StudentDashboard } from '@/pages/student/StudentDashboard';
import { MyClass } from '@/pages/student/MyClass';
import { ContentFeed } from '@/pages/student/ContentFeed';

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/onboarding" replace /> },

  // Public routes (redirect if already logged in)
  {
    element: <PublicOnlyRoute />,
    children: [
      { path: '/onboarding', element: <OnboardingChoice /> },
      { path: '/onboarding/create-school', element: <CreateSchool /> },
      { path: '/login', element: <Login /> },
    ],
  },

  // Principal routes
  {
    element: <RoleProtectedRoute allowedRoles={['PRINCIPAL']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard/principal', element: <PrincipalDashboard /> },
          { path: '/dashboard/principal/setup', element: <SetupWizard /> },
          { path: '/dashboard/principal/approval', element: <ContentApproval /> },
        ],
      },
    ],
  },

  // Teacher routes
  {
    element: <RoleProtectedRoute allowedRoles={['TEACHER']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard/teacher', element: <TeacherDashboard /> },
          { path: '/dashboard/teacher/classes', element: <MyClasses /> },
          { path: '/dashboard/teacher/upload', element: <UploadContent /> },
          { path: '/dashboard/teacher/content', element: <MyContent /> },
        ],
      },
    ],
  },

  // Student routes
  {
    element: <RoleProtectedRoute allowedRoles={['STUDENT']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard/student', element: <StudentDashboard /> },
          { path: '/dashboard/student/class', element: <MyClass /> },
          { path: '/dashboard/student/feed', element: <ContentFeed /> },
        ],
      },
    ],
  },

  { path: '*', element: <Navigate to="/onboarding" replace /> },
]);

export const AppRouter = () => (
  <>
    <RouterProvider router={router} />
    <Toaster position="top-right" richColors closeButton />
  </>
);
