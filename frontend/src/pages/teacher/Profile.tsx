// src/pages/teacher/Profile.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { teacherApi } from '@/api/endpoints';

const Profile: React.FC = () => {
  // Use object syntax for TanStack Query v5
  const { data, isLoading, isError } = useQuery({
    queryKey: ['teacher-profile'],
    queryFn: teacherApi.getProfile,
  });

  // data may be undefined — use `data` safely as `profile`
  const profile = data;

  if (isLoading) return <p className="text-center mt-5">Loading...</p>;
  if (isError) return <p className="text-center text-red-500 mt-5">Error loading profile</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6 mt-6">
      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-blue-600 text-white flex items-center justify-center rounded-full text-2xl font-bold">
          {(profile?.firstName?.charAt(0) || '') + (profile?.lastName?.charAt(0) || '')}
        </div>

        {/* Name + Email */}
        <div>
          <h2 className="text-2xl font-bold">
            {profile?.firstName ?? ''} {profile?.lastName ?? ''}
          </h2>
          <p className="text-gray-600">{profile?.email ?? ''}</p>
        </div>
      </div>

      {/* Employee Number */}
      <div className="mt-6">
        <strong className="block text-gray-700">Employee No:</strong>
        <p>{profile?.employeeNo ?? 'N/A'}</p>
      </div>

      {/* Subjects */}
      <div className="mt-4">
        <strong className="block text-gray-700">Subjects:</strong>
        <div className="flex flex-wrap gap-2 mt-1">
          {profile?.subjects && profile.subjects.length > 0 ? (
            profile.subjects.map((subject: string, idx: number) => (
              <span key={idx} className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                {subject}
              </span>
            ))
          ) : (
            <p>No subjects assigned</p>
          )}
        </div>
      </div>

      {/* Bio */}
      <div className="mt-4">
        <strong className="block text-gray-700 mb-1">Bio:</strong>
        <p>{profile?.bio ?? 'No bio provided'}</p>
      </div>

      {/* Contact */}
      <div className="mt-4">
        <strong className="block text-gray-700">Contact:</strong>
        <p>{profile?.contact ?? 'Not specified'}</p>
      </div>
    </div>
  );
};

export default Profile;
