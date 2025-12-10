import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { cn } from '@/lib/utils';
import { 
  Leaf, 
  Shield, 
  Users, 
  Briefcase, 
  Heart,
  ArrowRight,
  Phone
} from 'lucide-react';

type Step = 'splash' | 'role' | 'phone' | 'otp';

const roles: { value: UserRole; label: string; description: string; icon: React.ElementType }[] = [
  { value: 'admin', label: 'Admin', description: 'Manage projects & teams', icon: Shield },
  { value: 'team_leader', label: 'Team Leader', description: 'Lead field operations', icon: Users },
  { value: 'staff', label: 'Staff', description: 'Regular field work', icon: Briefcase },
  { value: 'volunteer', label: 'Volunteer', description: 'Join cleanup drives', icon: Heart },
];

export const Onboarding: React.FC = () => {
  const [step, setStep] = useState<Step>('splash');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setStep('phone');
  };

  const handlePhoneSubmit = () => {
    setStep('otp');
  };

  const handleOtpSubmit = async () => {
    if (!selectedRole) return;
    setIsLoading(true);
    try {
      await login(phone, otp, selectedRole);
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'splash') {
    return (
      <div className="min-h-screen gradient-hero flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-leaf/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center animate-fade-in">
          {/* Logo */}
          <div className="w-28 h-28 mx-auto mb-8 rounded-3xl gradient-nature shadow-glow flex items-center justify-center animate-float">
            <Leaf className="w-14 h-14 text-primary-foreground" />
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-3">
            FieldOps<span className="text-gradient-nature">360</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-xs mx-auto">
            Empowering environmental action through smart field operations
          </p>

          <Button 
            variant="hero" 
            size="xl"
            onClick={() => setStep('role')}
            className="gap-2"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/5 to-transparent" />
      </div>
    );
  }

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-md mx-auto pt-8 animate-slide-up">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-nature flex items-center justify-center">
              <Leaf className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Welcome!</h2>
            <p className="text-muted-foreground">Select your role to continue</p>
          </div>

          <div className="space-y-3">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <Card
                  key={role.value}
                  variant="interactive"
                  className={cn(
                    "p-4 opacity-0 animate-slide-up",
                    selectedRole === role.value && "ring-2 ring-primary border-primary"
                  )}
                  style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
                  onClick={() => handleRoleSelect(role.value)}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      selectedRole === role.value 
                        ? "gradient-nature text-primary-foreground" 
                        : "bg-primary/10 text-primary"
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{role.label}</p>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (step === 'phone') {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-md mx-auto pt-12 animate-slide-up">
          <button 
            onClick={() => setStep('role')}
            className="text-sm text-muted-foreground mb-8 flex items-center gap-1"
          >
            ← Back
          </button>

          <div className="w-16 h-16 mb-6 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Phone className="w-8 h-8 text-primary" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">Enter your phone</h2>
          <p className="text-muted-foreground mb-8">We'll send you a verification code</p>

          <div className="space-y-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                +91
              </span>
              <Input
                type="tel"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="pl-14 h-14 text-lg"
                maxLength={10}
              />
            </div>

            <Button 
              variant="hero" 
              size="xl" 
              className="w-full"
              onClick={handlePhoneSubmit}
              disabled={phone.length < 10}
            >
              Send OTP
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'otp') {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-md mx-auto pt-12 animate-slide-up">
          <button 
            onClick={() => setStep('phone')}
            className="text-sm text-muted-foreground mb-8 flex items-center gap-1"
          >
            ← Back
          </button>

          <div className="w-16 h-16 mb-6 rounded-2xl gradient-nature flex items-center justify-center">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">Verify OTP</h2>
          <p className="text-muted-foreground mb-8">
            Enter the code sent to +91 {phone}
          </p>

          <div className="space-y-4">
            <div className="flex gap-3 justify-center">
              {[0, 1, 2, 3].map((i) => (
                <Input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={otp[i] || ''}
                  onChange={(e) => {
                    const newOtp = otp.split('');
                    newOtp[i] = e.target.value;
                    setOtp(newOtp.join(''));
                    if (e.target.value && e.target.nextElementSibling) {
                      (e.target.nextElementSibling as HTMLInputElement).focus();
                    }
                  }}
                  className="w-14 h-14 text-center text-2xl font-bold"
                />
              ))}
            </div>

            <Button 
              variant="hero" 
              size="xl" 
              className="w-full"
              onClick={handleOtpSubmit}
              disabled={otp.length < 4 || isLoading}
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Didn't receive code?{' '}
              <button className="text-primary font-medium">Resend</button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
