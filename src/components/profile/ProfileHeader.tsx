import type { UserProfile } from "@/lib/types";

interface ProfileHeaderProps {
  profile: UserProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <section className="flex flex-col md:flex-row items-center md:items-start gap-4">
      {/* Avatar */}
      <div className="relative">
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-indigo-900 p-1">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-indigo-900 flex items-center justify-center">
            <span className="text-white text-3xl font-bold">
              {profile.name.charAt(0)}
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 bg-indigo-900 text-white text-xs font-bold px-2 py-1 rounded-full border-2 border-white">
          {profile.levelCode}
        </div>
      </div>

      {/* Info */}
      <div className="text-center md:text-left flex flex-col justify-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-indigo-900">
          {profile.name}
        </h2>
        <p className="text-base text-gray-500">
          Level {profile.levelCode} - {profile.level}
        </p>
        <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
          {profile.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                tag.includes("Daily Goal")
                  ? "border border-gray-300 text-gray-600"
                  : "bg-indigo-100 text-indigo-900"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
