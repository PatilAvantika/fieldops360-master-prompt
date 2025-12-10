import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TaskCard } from '@/components/tasks/TaskCard';
import { mockTasks } from '@/data/mockData';
import { TaskStatus } from '@/types';
import { cn } from '@/lib/utils';
import { 
  ArrowLeft,
  Search,
  Filter,
  Plus
} from 'lucide-react';
import { Input } from '@/components/ui/input';

const statusFilters: { value: TaskStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const Tasks: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<TaskStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = mockTasks.filter(task => {
    const matchesFilter = activeFilter === 'all' || task.status === activeFilter;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-bold text-foreground">Tasks</h1>
          </div>
          <Button size="sm" onClick={() => navigate('/tasks/new')}>
            <Plus className="w-4 h-4 mr-1" />
            New
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {statusFilters.map(filter => (
            <Button
              key={filter.value}
              variant={activeFilter === filter.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "shrink-0",
                activeFilter === filter.value && "shadow-soft"
              )}
            >
              {filter.label}
              {filter.value !== 'all' && (
                <Badge 
                  variant={activeFilter === filter.value ? 'secondary' : 'muted'}
                  className="ml-1.5 text-[10px] px-1.5"
                >
                  {mockTasks.filter(t => t.status === filter.value).length}
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </header>

      {/* Task List */}
      <div className="p-4 space-y-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onView={() => navigate(`/tasks/${task.id}`)}
              onJoin={task.status === 'pending' ? () => {} : undefined}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No tasks found</p>
            <Button variant="link" onClick={() => setActiveFilter('all')}>
              Clear filters
            </Button>
          </div>
        )}
      </div>

      {/* FAB */}
      <button 
        className="floating-action"
        onClick={() => navigate('/tasks/new')}
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
};
