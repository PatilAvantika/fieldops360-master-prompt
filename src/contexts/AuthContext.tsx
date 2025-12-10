import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string, otp: string, role: UserRole) => Promise<void>;
  logout: () => void;
  setUserRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<UserRole, User> = {
  admin: {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya@fieldops360.org',
    phone: '+91 98765 43210',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    volunteerHours: 0,
    tasksCompleted: 0,
    badges: [],
    skills: ['management', 'planning'],
    createdAt: new Date(),
  },
  team_leader: {
    id: '2',
    name: 'Rahul Verma',
    email: 'rahul@fieldops360.org',
    phone: '+91 98765 43211',
    role: 'team_leader',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    volunteerHours: 120,
    tasksCompleted: 45,
    badges: [],
    skills: ['leadership', 'cleanup', 'plantation'],
    createdAt: new Date(),
  },
  staff: {
    id: '3',
    name: 'Anjali Patel',
    email: 'anjali@fieldops360.org',
    phone: '+91 98765 43212',
    role: 'staff',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    volunteerHours: 240,
    tasksCompleted: 89,
    badges: [],
    skills: ['awareness', 'survey'],
    createdAt: new Date(),
  },
  volunteer: {
    id: '4',
    name: 'Arjun Kumar',
    email: 'arjun@example.com',
    phone: '+91 98765 43213',
    role: 'volunteer',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    volunteerHours: 48,
    tasksCompleted: 12,
    badges: [],
    skills: ['cleanup'],
    createdAt: new Date(),
  },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (phone: string, otp: string, role: UserRole) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser(mockUsers[role]);
  };

  const logout = () => {
    setUser(null);
  };

  const setUserRole = (role: UserRole) => {
    setUser(mockUsers[role]);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, setUserRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
