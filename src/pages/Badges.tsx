import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BadgeCard } from '@/components/gamification/BadgeCard';
import { mockBadges } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { 
  ArrowLeft,
  Trophy,
  Star,
  TrendingUp
} from 'lucide-react';

export const Badges: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const unlockedBadges = mockBadges.filter(b => b.unlockedAt);
  const lockedBadges = mockBadges.filter(b => !b.unlockedAt);

  const tiers = ['bronze', 'silver', 'gold', 'platinum'] as const;
  const tierCounts = tiers.map(tier => ({
    tier,
    unlocked: unlockedBadges.filter(b => b.tier === tier).length,
    total: mockBadges.filter(b => b.tier === tier).length,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-nature px-4 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-primary-foreground blur-2xl" />
        </div>
        
        <div className="relative z-10">
          <Button 
            variant="glass" 
            size="icon" 
            className="mb-4 text-primary-foreground"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground">Badge Collection</h1>
              <p className="text-primary-foreground/70">
                {unlockedBadges.length} of {mockBadges.length} unlocked
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 -mt-10 relative z-20">
        <Card className="p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">Collection Progress</span>
            <span className="text-sm font-bold text-primary">
              {Math.round((unlockedBadges.length / mockBadges.length) * 100)}%
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full gradient-nature rounded-full transition-all duration-500"
              style={{ width: `${(unlockedBadges.length / mockBadges.length) * 100}%` }}
            />
          </div>
          
          {/* Tier Progress */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {tierCounts.map(({ tier, unlocked, total }) => (
              <div key={tier} className="text-center">
                <div className={`text-lg font-bold ${
                  tier === 'bronze' ? 'text-amber-600' :
                  tier === 'silver' ? 'text-slate-400' :
                  tier === 'gold' ? 'text-yellow-500' :
                  'text-cyan-400'
                }`}>
                  {unlocked}/{total}
                </div>
                <p className="text-[10px] text-muted-foreground capitalize">{tier}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Badges */}
      <div className="p-4 space-y-6">
        {/* Unlocked */}
        {unlockedBadges.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-sunshine" />
              <h2 className="text-lg font-bold text-foreground">Unlocked</h2>
              <Badge variant="nature">{unlockedBadges.length}</Badge>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {unlockedBadges.map(badge => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  isUnlocked={true}
                  size="md"
                />
              ))}
            </div>
          </section>
        )}

        {/* Locked */}
        {lockedBadges.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-muted-foreground" />
              <h2 className="text-lg font-bold text-foreground">Keep Going!</h2>
              <Badge variant="muted">{lockedBadges.length}</Badge>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {lockedBadges.map(badge => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  isUnlocked={false}
                  size="md"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
