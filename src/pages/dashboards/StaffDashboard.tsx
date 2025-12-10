import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/dashboard/StatCard';
import { TaskCard } from '@/components/tasks/TaskCard';
import { useAuth } from '@/contexts/AuthContext';
import { mockTasks } from '@/data/mockData';
import { 
  Clock, 
  CheckCircle, 
  ClipboardList,
  Calendar,
  ChevronRight,
  Bell,
  FileText,
  TrendingUp
} from 'lucide-react';

export const StaffDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const assignedTasks = mockTasks.filter(t => t.status !== 'completed').slice(0, 3);
  const pendingReports = 2;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-forest px-6 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-leaf blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <img 
                src={user?.avatarUrl} 
                alt={user?.name}
                className="w-12 h-12 rounded-full border-2 border-forest-foreground/30"
              />
              <div>
                <p className="text-forest-foreground/70 text-sm">Staff Member</p>
                <h1 className="text-xl font-bold text-forest-foreground">{user?.name}</h1>
              </div>
            </div>
            <Button variant="glass" size="icon" className="text-forest-foreground">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={<Clock className="w-5 h-5" />}
            label="Hours"
            value={user?.volunteerHours || 0}
          />
          <StatCard
            icon={<CheckCircle className="w-5 h-5" />}
            label="Tasks"
            value={user?.tasksCompleted || 0}
          />
          <StatCard
            icon={<FileText className="w-5 h-5" />}
            label="Reports"
            value={pendingReports}
            variant="accent"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="default" 
            className="h-auto py-4 flex-col gap-2"
            onClick={() => navigate('/attendance')}
          >
            <Calendar className="w-6 h-6" />
            <span>Check In</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-4 flex-col gap-2"
            onClick={() => navigate('/reports/new')}
          >
            <FileText className="w-6 h-6" />
            <span>New Report</span>
          </Button>
        </div>

        {/* Pending Reports Alert */}
        {pendingReports > 0 && (
          <Card className="p-4 border-sunshine/50 bg-sunshine/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sunshine/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{pendingReports} pending reports</p>
                  <p className="text-sm text-muted-foreground">Complete before end of day</p>
                </div>
              </div>
              <Button variant="sunshine" size="sm">
                Submit
              </Button>
            </div>
          </Card>
        )}

        {/* Assigned Tasks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Assigned Tasks</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
              See all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {assignedTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                compact
                onView={() => navigate(`/tasks/${task.id}`)}
              />
            ))}
          </div>
        </section>

        {/* Weekly Progress */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Weekly Progress</h2>
          <Card className="p-4">
            <div className="flex items-center gap-4 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Tasks completed</span>
                  <span className="font-medium">8/10</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-4/5 gradient-nature rounded-full" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center pt-4 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-foreground">32</p>
                <p className="text-xs text-muted-foreground">Hours this week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">+15%</p>
                <p className="text-xs text-muted-foreground">vs last week</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};
