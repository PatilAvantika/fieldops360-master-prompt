import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { VolunteerDashboard } from './dashboards/VolunteerDashboard';
import { StaffDashboard } from './dashboards/StaffDashboard';
import { TeamLeaderDashboard } from './dashboards/TeamLeaderDashboard';
import { AdminDashboard } from './dashboards/AdminDashboard';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'team_leader':
      return <TeamLeaderDashboard />;
    case 'staff':
      return <StaffDashboard />;
    case 'volunteer':
    default:
      return <VolunteerDashboard />;
  }
};
