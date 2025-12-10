import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Task } from '@/types';
import { cn } from '@/lib/utils';
import { 
  MapPin, 
  Clock, 
  Users, 
  Trash2, 
  TreePine, 
  Megaphone, 
  ClipboardList, 
  Recycle,
  ChevronRight
} from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onView?: () => void;
  onJoin?: () => void;
  compact?: boolean;
}

const taskTypeConfig = {
  cleanup: { icon: Trash2, color: 'text-primary', bg: 'bg-primary/10', label: 'Cleanup' },
  plantation: { icon: TreePine, color: 'text-leaf', bg: 'bg-leaf/10', label: 'Plantation' },
  awareness: { icon: Megaphone, color: 'text-sky', bg: 'bg-sky/10', label: 'Awareness' },
  survey: { icon: ClipboardList, color: 'text-earth', bg: 'bg-earth/10', label: 'Survey' },
  waste_collection: { icon: Recycle, color: 'text-sunshine', bg: 'bg-sunshine/10', label: 'Waste Collection' },
};

const priorityConfig = {
  low: { color: 'bg-muted text-muted-foreground' },
  medium: { color: 'bg-sky/15 text-sky' },
  high: { color: 'bg-sunshine/15 text-accent-foreground' },
  urgent: { color: 'bg-destructive/15 text-destructive' },
};

const statusConfig = {
  pending: { label: 'Pending', variant: 'outline' as const },
  in_progress: { label: 'In Progress', variant: 'nature' as const },
  completed: { label: 'Completed', variant: 'success' as const },
  cancelled: { label: 'Cancelled', variant: 'muted' as const },
};

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onView, 
  onJoin,
  compact = false 
}) => {
  const typeConfig = taskTypeConfig[task.type];
  const TypeIcon = typeConfig.icon;
  const status = statusConfig[task.status];

  if (compact) {
    return (
      <Card 
        variant="interactive" 
        className="p-4"
        onClick={onView}
      >
        <div className="flex items-center gap-3">
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", typeConfig.bg)}>
            <TypeIcon className={cn("w-5 h-5", typeConfig.color)} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">{task.title}</p>
            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{task.location.name || task.location.address}</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="overflow-hidden">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", typeConfig.bg)}>
            <TypeIcon className={cn("w-6 h-6", typeConfig.color)} />
          </div>
          <div className="flex gap-2">
            <Badge variant={status.variant}>{status.label}</Badge>
            <Badge className={priorityConfig[task.priority].color}>
              {task.priority}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-foreground mb-1">{task.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{task.description}</p>

        {/* Meta */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="truncate">{task.location.name || task.location.address}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>{task.estimatedDuration} min</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            <span>{task.assignedUsers.length}/{task.requiredVolunteers} volunteers</span>
          </div>
        </div>

        {/* Assigned Avatars */}
        {task.assignedUsers.length > 0 && (
          <div className="flex items-center mb-4">
            <div className="flex -space-x-2">
              {task.assignedUsers.slice(0, 4).map((user, i) => (
                <img
                  key={user.id}
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border-2 border-card"
                />
              ))}
              {task.assignedUsers.length > 4 && (
                <div className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center text-xs font-medium">
                  +{task.assignedUsers.length - 4}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {onJoin && task.status === 'pending' && (
            <Button onClick={onJoin} className="flex-1">
              Join Task
            </Button>
          )}
          <Button variant="outline" onClick={onView} className={!onJoin ? 'flex-1' : ''}>
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};
