import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { 
  ArrowLeft,
  Settings,
  LogOut,
  Award,
  Clock,
  CheckCircle,
  FileText,
  ChevronRight,
  Bell,
  HelpCircle,
  Shield
} from 'lucide-react';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { icon: Award, label: 'My Certificates', path: '/certificates' },
    { icon: Clock, label: 'Activity History', path: '/history' },
    { icon: FileText, label: 'My Reports', path: '/reports' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Help & Support', path: '/help' },
    { icon: Shield, label: 'Privacy', path: '/privacy' },
  ];

  const roleLabels = {
    admin: 'Administrator',
    team_leader: 'Team Leader',
    staff: 'Staff Member',
    volunteer: 'Volunteer',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-bold text-foreground">Profile</h1>
          </div>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Profile Card */}
        <Card className="p-6 text-center">
          <div className="relative inline-block">
            <img 
              src={user?.avatarUrl} 
              alt={user?.name}
              className="w-24 h-24 rounded-full mx-auto border-4 border-primary/20"
            />
            <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full gradient-nature flex items-center justify-center border-4 border-card">
              <CheckCircle className="w-4 h-4 text-primary-foreground" />
            </div>
          </div>
          
          <h2 className="text-xl font-bold text-foreground mt-4">{user?.name}</h2>
          <Badge variant="nature" className="mt-2">
            {user?.role && roleLabels[user.role]}
          </Badge>
          
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
            <div>
              <p className="text-2xl font-bold text-primary">{user?.volunteerHours}</p>
              <p className="text-xs text-muted-foreground">Hours</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{user?.tasksCompleted}</p>
              <p className="text-xs text-muted-foreground">Tasks</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-sunshine">3</p>
              <p className="text-xs text-muted-foreground">Badges</p>
            </div>
          </div>
        </Card>

        {/* Impact Summary */}
        <Card variant="nature" className="p-4">
          <h3 className="font-semibold text-foreground mb-3">Your Environmental Impact</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card/50 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-primary">45 kg</p>
              <p className="text-xs text-muted-foreground">Waste Collected</p>
            </div>
            <div className="bg-card/50 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-leaf">12</p>
              <p className="text-xs text-muted-foreground">Trees Planted</p>
            </div>
            <div className="bg-card/50 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-sky">28</p>
              <p className="text-xs text-muted-foreground">People Educated</p>
            </div>
            <div className="bg-card/50 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-earth">5</p>
              <p className="text-xs text-muted-foreground">Areas Cleaned</p>
            </div>
          </div>
        </Card>

        {/* Menu Items */}
        <Card className="divide-y divide-border">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <span className="font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            );
          })}
        </Card>

        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full text-destructive border-destructive/30 hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>

        {/* Version */}
        <p className="text-center text-xs text-muted-foreground">
          FieldOps360 v1.0.0
        </p>
      </div>
    </div>
  );
};
