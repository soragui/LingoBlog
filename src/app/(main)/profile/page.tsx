import { Flame, BookOpen, Headphones } from "lucide-react";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { DailyGoalRing } from "@/components/profile/DailyGoalRing";
import { StatCard } from "@/components/profile/StatCard";
import { MenuList } from "@/components/profile/MenuList";
import { userProfile } from "@/lib/data";

export default function ProfilePage() {
  return (
    <div className="px-4 space-y-8">
      <ProfileHeader profile={userProfile} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4">
          <DailyGoalRing
            current={userProfile.dailyProgressMinutes}
            total={userProfile.dailyGoalMinutes}
          />
        </div>
        <div className="md:col-span-8 grid grid-cols-3 gap-4">
          <StatCard
            icon={<Flame className="w-6 h-6" />}
            value={String(userProfile.streak)}
            label="Days Streak"
          />
          <StatCard
            icon={<BookOpen className="w-6 h-6" />}
            value={userProfile.wordsLearned.toLocaleString()}
            label="Words Learned"
          />
          <StatCard
            icon={<Headphones className="w-6 h-6" />}
            value={String(userProfile.listeningHours)}
            label="Listening Hours"
          />
        </div>
      </div>

      <MenuList />
    </div>
  );
}
