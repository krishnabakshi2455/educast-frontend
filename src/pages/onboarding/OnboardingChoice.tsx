import { useNavigate } from 'react-router-dom';
import { School, Key, Radio } from 'lucide-react';

export const OnboardingChoice = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl mb-4">
          <Radio className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">EduCast</h1>
        <p className="text-gray-500 mt-2">School content broadcasting platform</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl">
        <button
          onClick={() => navigate('/onboarding/create-school')}
          className="group bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-500 p-8 text-left transition-all shadow-sm hover:shadow-md"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
            <School className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Create New School</h2>
          <p className="text-sm text-gray-500">Set up a new school on EduCast and get your unique school code.</p>
        </button>
        <button
          onClick={() => navigate('/login')}
          className="group bg-white rounded-2xl border-2 border-gray-200 hover:border-indigo-500 p-8 text-left transition-all shadow-sm hover:shadow-md"
        >
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
            <Key className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">I Already Have School ID</h2>
          <p className="text-sm text-gray-500">Sign in to your school's EduCast account using your school code.</p>
        </button>
      </div>
    </div>
  );
};
