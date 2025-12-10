import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/dashboard/StatCard';
import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockDailyStats } from '@/data/mockData';
import { 
  Users,
  Trash2,
  TreePine,
  Clock,
  ChevronRight,
  Bell,
  Settings,
  TrendingUp,
  MapPin,
  BarChart3,
  Calendar
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const chartData = mockDailyStats.map(stat => ({
    date: stat.date.toLocaleDateString('en-US', { weekday: 'short' }),
    waste: stat.wasteCollected,
    volunteers: stat.volunteersActive,
  })).reverse();

  const totalStats = {
    wasteCollected: mockDailyStats.reduce((sum, s) => sum + s.wasteCollected, 0),
    volunteerHours: mockDailyStats.reduce((sum, s) => sum + s.hoursContributed, 0),
    tasksCompleted: mockDailyStats.reduce((sum, s) => sum + s.tasksCompleted, 0),
    saplings: mockDailyStats.reduce((sum, s) => sum + s.saplings, 0),
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-nature px-6 pt-12 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary-foreground blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-leaf blur-3xl" />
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
                <p className="text-primary-foreground/70 text-sm">Admin Dashboard</p>
                <h1 className="text-xl font-bold text-primary-foreground">{user?.name}</h1>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="glass" size="icon" className="text-primary-foreground">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="glass" size="icon" className="text-primary-foreground">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge className="bg-primary-foreground/20 text-primary-foreground border-0">
              <TrendingUp className="w-3 h-3 mr-1" />
              +23% this week
            </Badge>
            <Badge className="bg-primary-foreground/20 text-primary-foreground border-0">
              {mockProjects.length} active projects
            </Badge>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<Trash2 className="w-5 h-5" />}
            label="Waste Collected"
            value={totalStats.wasteCollected}
            suffix="kg"
            trend={{ value: 23, isPositive: true }}
            variant="primary"
          />
          <StatCard
            icon={<Clock className="w-5 h-5" />}
            label="Volunteer Hours"
            value={totalStats.volunteerHours}
            suffix="hrs"
            trend={{ value: 15, isPositive: true }}
          />
          <StatCard
            icon={<TreePine className="w-5 h-5" />}
            label="Trees Planted"
            value={totalStats.saplings}
          />
          <StatCard
            icon={<Users className="w-5 h-5" />}
            label="Active Volunteers"
            value={156}
            trend={{ value: 8, isPositive: true }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Activity Chart */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Weekly Activity</h2>
            <Button variant="ghost" size="sm">
              <BarChart3 className="w-4 h-4 mr-1" />
              Details
            </Button>
          </div>
          <Card className="p-4">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorWaste" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="waste" 
                  stroke="hsl(142, 71%, 45%)" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorWaste)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </section>

        {/* Active Projects */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Active Projects</h2>
            <Button variant="ghost" size="sm">
              Manage <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {mockProjects.map(project => (
              <Card key={project.id} variant="interactive" className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{project.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      {project.location.address}
                    </div>
                  </div>
                  <Badge variant="nature">Active</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-muted/50 rounded-lg p-2">
                    <p className="text-lg font-bold text-foreground">{project.totalWasteCollected}</p>
                    <p className="text-[10px] text-muted-foreground">kg waste</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-2">
                    <p className="text-lg font-bold text-foreground">{project.totalVolunteerHours}</p>
                    <p className="text-[10px] text-muted-foreground">hours</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-2">
                    <p className="text-lg font-bold text-foreground">{project.totalTasks}</p>
                    <p className="text-[10px] text-muted-foreground">tasks</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Calendar className="w-6 h-6 text-primary" />
              <span>Create Task</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Users className="w-6 h-6 text-primary" />
              <span>Manage Teams</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <BarChart3 className="w-6 h-6 text-primary" />
              <span>View Analytics</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <MapPin className="w-6 h-6 text-primary" />
              <span>Heatmap</span>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};
