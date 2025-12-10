import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/dashboard/StatCard';
import { TaskCard } from '@/components/tasks/TaskCard';
import { BadgeCard } from '@/components/gamification/BadgeCard';
import { useAuth } from '@/contexts/AuthContext';
import { mockTasks, mockBadges } from '@/data/mockData';
import { 
  Clock, 
  CheckCircle, 
  Award, 
  Calendar,
  ChevronRight,
  Bell,
  Sparkles
} from 'lucide-react';

export const VolunteerDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const todaysTasks = mockTasks.filter(t => t.status === 'pending').slice(0, 2);
  const unlockedBadges = mockBadges.filter(b => b.unlockedAt);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-nature px-6 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-primary-foreground/20 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-primary-foreground/10 blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <img 
                src={user?.avatarUrl} 
                alt={user?.name}
                className="w-12 h-12 rounded-full border-2 border-primary-foreground/30"
              />
              <div>
                <p className="text-primary-foreground/70 text-sm">Good morning 👋</p>
                <h1 className="text-xl font-bold text-primary-foreground">{user?.name}</h1>
              </div>
            </div>
            <Button variant="glass" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-sunshine rounded-full text-[10px] font-bold flex items-center justify-center text-accent-foreground">
                2
              </span>
            </Button>
          </div>

          <Badge className="bg-primary-foreground/20 text-primary-foreground border-0">
            <Sparkles className="w-3 h-3 mr-1" />
            Level 3 Eco Warrior
          </Badge>
        </div>
      </header>

      {/* Stats Cards - overlapping header */}
      <div className="px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<Clock className="w-5 h-5" />}
            label="Hours Contributed"
            value={user?.volunteerHours || 0}
            suffix="hrs"
          />
          <StatCard
            icon={<CheckCircle className="w-5 h-5" />}
            label="Tasks Completed"
            value={user?.tasksCompleted || 0}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Quick Check-in */}
        <Card variant="nature" className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-nature flex items-center justify-center animate-pulse-glow">
                <Calendar className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Ready to check in?</p>
                <p className="text-sm text-muted-foreground">Start your field activity</p>
              </div>
            </div>
            <Button onClick={() => navigate('/attendance')}>
              Check In
            </Button>
          </div>
        </Card>

        {/* Today's Tasks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Today's Tasks</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
              See all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {todaysTasks.length > 0 ? (
              todaysTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  compact
                  onView={() => navigate(`/tasks/${task.id}`)}
                />
              ))
            ) : (
              <Card variant="muted" className="p-6 text-center">
                <p className="text-muted-foreground">No tasks scheduled for today</p>
                <Button variant="link" onClick={() => navigate('/tasks')}>
                  Browse open tasks
                </Button>
              </Card>
            )}
          </div>
        </section>

        {/* Recent Badges */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Your Badges</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/badges')}>
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <Card className="p-4">
            <div className="flex gap-4 overflow-x-auto pb-2">
              {mockBadges.slice(0, 4).map(badge => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  isUnlocked={!!badge.unlockedAt}
                  size="sm"
                />
              ))}
            </div>
          </Card>
        </section>

        {/* Impact Summary */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Your Impact</h2>
          <Card variant="nature" className="p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">45</p>
                <p className="text-xs text-muted-foreground">kg waste collected</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-leaf">12</p>
                <p className="text-xs text-muted-foreground">trees planted</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-sky">28</p>
                <p className="text-xs text-muted-foreground">people educated</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};
