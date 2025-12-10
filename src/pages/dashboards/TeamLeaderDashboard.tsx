import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/dashboard/StatCard';
import { useAuth } from '@/contexts/AuthContext';
import { mockTasks } from '@/data/mockData';
import { 
  Users,
  CheckCircle,
  ClipboardCheck,
  Calendar,
  ChevronRight,
  Bell,
  Plus,
  Camera,
  Package,
  UserCheck
} from 'lucide-react';

export const TeamLeaderDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const teamSize = 8;
  const presentToday = 6;
  const todaysTasks = mockTasks.filter(t => t.status === 'in_progress').slice(0, 2);

  const teamMembers = [
    { id: '1', name: 'Priya S.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', status: 'present' },
    { id: '2', name: 'Rahul V.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', status: 'present' },
    { id: '3', name: 'Anjali P.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', status: 'absent' },
    { id: '4', name: 'Arjun K.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100', status: 'present' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-earth px-6 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-earth-foreground blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <img 
                src={user?.avatarUrl} 
                alt={user?.name}
                className="w-12 h-12 rounded-full border-2 border-earth-foreground/30"
              />
              <div>
                <p className="text-earth-foreground/70 text-sm">Team Leader</p>
                <h1 className="text-xl font-bold text-earth-foreground">{user?.name}</h1>
              </div>
            </div>
            <Button variant="glass" size="icon" className="text-earth-foreground">
              <Bell className="w-5 h-5" />
            </Button>
          </div>

          <Badge className="bg-earth-foreground/20 text-earth-foreground border-0">
            <Users className="w-3 h-3 mr-1" />
            Team Alpha - {teamSize} members
          </Badge>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={<UserCheck className="w-5 h-5" />}
            label="Present"
            value={`${presentToday}/${teamSize}`}
          />
          <StatCard
            icon={<CheckCircle className="w-5 h-5" />}
            label="Tasks Today"
            value={todaysTasks.length}
          />
          <StatCard
            icon={<ClipboardCheck className="w-5 h-5" />}
            label="Reports"
            value={3}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1.5 text-xs"
            onClick={() => navigate('/tasks/new')}
          >
            <Plus className="w-5 h-5" />
            <span>New Task</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1.5 text-xs"
            onClick={() => navigate('/team/photo')}
          >
            <Camera className="w-5 h-5" />
            <span>Group Photo</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1.5 text-xs"
            onClick={() => navigate('/resources')}
          >
            <Package className="w-5 h-5" />
            <span>Resources</span>
          </Button>
        </div>

        {/* Team Attendance */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Team Attendance</h2>
            <Button variant="ghost" size="sm">
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <Card className="p-4">
            <div className="flex gap-3 overflow-x-auto pb-2">
              {teamMembers.map(member => (
                <div key={member.id} className="flex flex-col items-center gap-2 min-w-[60px]">
                  <div className="relative">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-card ${
                      member.status === 'present' ? 'bg-primary' : 'bg-destructive'
                    }`} />
                  </div>
                  <span className="text-xs text-muted-foreground truncate w-full text-center">
                    {member.name}
                  </span>
                </div>
              ))}
              <div className="flex flex-col items-center gap-2 min-w-[60px]">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  +{teamSize - teamMembers.length}
                </div>
                <span className="text-xs text-muted-foreground">more</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Resource Checklist */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Resource Checklist</h2>
            <Badge variant="nature">4/5 Ready</Badge>
          </div>
          <Card className="divide-y divide-border">
            {[
              { name: 'Garbage Bags', count: 50, ready: true },
              { name: 'Gloves', count: 25, ready: true },
              { name: 'First Aid Kit', count: 2, ready: true },
              { name: 'Water Bottles', count: 30, ready: true },
              { name: 'Signage', count: 5, ready: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    item.ready ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'
                  }`}>
                    {item.ready ? <CheckCircle className="w-4 h-4" /> : <Package className="w-4 h-4" />}
                  </div>
                  <span className="font-medium text-foreground">{item.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{item.count} pcs</span>
              </div>
            ))}
          </Card>
        </section>

        {/* Active Tasks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Active Tasks</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
              See all <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {todaysTasks.map(task => (
              <Card key={task.id} variant="interactive" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{task.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {task.assignedUsers.length}/{task.requiredVolunteers} volunteers
                    </p>
                  </div>
                  <Badge variant="nature">In Progress</Badge>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
