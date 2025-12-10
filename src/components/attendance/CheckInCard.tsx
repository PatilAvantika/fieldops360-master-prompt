import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Camera, MapPin, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface CheckInCardProps {
  isCheckedIn: boolean;
  checkInTime?: Date;
  onCheckIn: () => void;
  onCheckOut: () => void;
  location?: { lat: number; lng: number; address: string };
  authStatus?: 'pending' | 'verified' | 'failed';
}

export const CheckInCard: React.FC<CheckInCardProps> = ({
  isCheckedIn,
  checkInTime,
  onCheckIn,
  onCheckOut,
  location,
  authStatus,
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [elapsedTime, setElapsedTime] = useState('00:00:00');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      if (checkInTime && isCheckedIn) {
        const elapsed = new Date().getTime() - checkInTime.getTime();
        const hours = Math.floor(elapsed / 3600000);
        const minutes = Math.floor((elapsed % 3600000) / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        setElapsedTime(
          `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [checkInTime, isCheckedIn]);

  const AuthStatusBadge = () => {
    if (!authStatus) return null;
    
    const config = {
      pending: { icon: Loader2, label: 'Verifying...', className: 'bg-muted text-muted-foreground' },
      verified: { icon: CheckCircle, label: 'Verified', className: 'bg-primary/15 text-primary' },
      failed: { icon: XCircle, label: 'Verification Failed', className: 'bg-destructive/15 text-destructive' },
    };

    const { icon: Icon, label, className } = config[authStatus];

    return (
      <Badge className={cn("gap-1", className)}>
        <Icon className={cn("w-3 h-3", authStatus === 'pending' && "animate-spin")} />
        {label}
      </Badge>
    );
  };

  return (
    <Card variant="nature" className="overflow-hidden">
      <div className={cn(
        "p-6 text-center transition-all duration-500",
        isCheckedIn ? "gradient-nature text-primary-foreground" : ""
      )}>
        {/* Time Display */}
        <div className="mb-4">
          <p className={cn(
            "text-sm font-medium mb-1",
            isCheckedIn ? "text-primary-foreground/70" : "text-muted-foreground"
          )}>
            {isCheckedIn ? 'Session Duration' : 'Current Time'}
          </p>
          <p className="text-4xl font-bold tracking-tight">
            {isCheckedIn ? elapsedTime : currentTime.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })}
          </p>
        </div>

        {/* Location */}
        {location && (
          <div className={cn(
            "flex items-center justify-center gap-2 mb-4 text-sm",
            isCheckedIn ? "text-primary-foreground/70" : "text-muted-foreground"
          )}>
            <MapPin className="w-4 h-4" />
            <span className="truncate max-w-[200px]">{location.address}</span>
          </div>
        )}

        {/* Auth Status */}
        {isCheckedIn && (
          <div className="mb-4">
            <AuthStatusBadge />
          </div>
        )}

        {/* Check-in/out Button */}
        <Button
          variant={isCheckedIn ? "glass" : "hero"}
          size="xl"
          onClick={isCheckedIn ? onCheckOut : onCheckIn}
          className={cn(
            "w-full gap-3",
            isCheckedIn 
              ? "bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-primary-foreground/30" 
              : ""
          )}
        >
          {isCheckedIn ? (
            <>
              <Clock className="w-5 h-5" />
              Check Out
            </>
          ) : (
            <>
              <Camera className="w-5 h-5" />
              Check In with Selfie
            </>
          )}
        </Button>

        {!isCheckedIn && (
          <p className="text-xs text-muted-foreground mt-3">
            GPS location and photo will be captured for verification
          </p>
        )}
      </div>

      {/* Check-in Details */}
      {isCheckedIn && checkInTime && (
        <div className="p-4 border-t border-border/50 bg-card">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Checked in at</span>
            <span className="font-medium">
              {checkInTime.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
              })}
            </span>
          </div>
        </div>
      )}
    </Card>
  );
};
