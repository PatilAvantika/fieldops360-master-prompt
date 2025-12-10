import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckInCard } from '@/components/attendance/CheckInCard';
import { useAuth } from '@/contexts/AuthContext';
import { 
  ArrowLeft,
  MapPin,
  History,
  CheckCircle,
  Clock,
  Calendar
} from 'lucide-react';

export const Attendance: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | undefined>();
  const [authStatus, setAuthStatus] = useState<'pending' | 'verified' | 'failed' | undefined>();
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | undefined>();

  useEffect(() => {
    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: 'Marina Beach, Chennai',
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocation({
            lat: 13.0499,
            lng: 80.2824,
            address: 'Location unavailable',
          });
        }
      );
    }
  }, []);

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    setCheckInTime(new Date());
    setAuthStatus('pending');
    
    // Simulate AI verification
    setTimeout(() => {
      setAuthStatus('verified');
    }, 3000);
  };

  const handleCheckOut = () => {
    setIsCheckedIn(false);
    setCheckInTime(undefined);
    setAuthStatus(undefined);
  };

  const attendanceHistory = [
    { date: new Date(), checkIn: '09:00 AM', checkOut: '05:30 PM', hours: 8.5, status: 'verified' },
    { date: new Date(Date.now() - 86400000), checkIn: '09:15 AM', checkOut: '06:00 PM', hours: 8.75, status: 'verified' },
    { date: new Date(Date.now() - 172800000), checkIn: '08:45 AM', checkOut: '05:00 PM', hours: 8.25, status: 'verified' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-bold text-foreground">Attendance</h1>
            <p className="text-xs text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'short', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Check-in Card */}
        <CheckInCard
          isCheckedIn={isCheckedIn}
          checkInTime={checkInTime}
          onCheckIn={handleCheckIn}
          onCheckOut={handleCheckOut}
          location={location}
          authStatus={authStatus}
        />

        {/* Today's Summary */}
        {isCheckedIn && (
          <Card className="p-4">
            <h3 className="font-semibold text-foreground mb-3">Today's Activity</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <p className="text-lg font-bold text-foreground">1</p>
                <p className="text-xs text-muted-foreground">Location</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <p className="text-lg font-bold text-foreground">2</p>
                <p className="text-xs text-muted-foreground">Tasks Done</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <p className="text-lg font-bold text-foreground">4.5</p>
                <p className="text-xs text-muted-foreground">Hours</p>
              </div>
            </div>
          </Card>
        )}

        {/* History */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-bold text-foreground">Recent History</h2>
          </div>
          <div className="space-y-3">
            {attendanceHistory.map((entry, i) => (
              <Card key={i} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {entry.date.toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {entry.checkIn} - {entry.checkOut}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{entry.hours}h</p>
                    <Badge variant="success" className="text-[10px]">
                      <CheckCircle className="w-2.5 h-2.5 mr-0.5" />
                      Verified
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Monthly Summary */}
        <Card variant="nature" className="p-4">
          <h3 className="font-semibold text-foreground mb-4">This Month</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-3xl font-bold text-primary">48</p>
              <p className="text-sm text-muted-foreground">Total Hours</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">12</p>
              <p className="text-sm text-muted-foreground">Days Present</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Attendance Rate</span>
              <span className="font-semibold text-primary">92%</span>
            </div>
            <div className="h-2 bg-muted rounded-full mt-2 overflow-hidden">
              <div className="h-full w-[92%] gradient-nature rounded-full" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
