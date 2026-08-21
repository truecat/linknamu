type ProfileProps = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

export default function Profile({ name, bio, avatarUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="h-40 w-40 overflow-hidden rounded-full border border-black/10 bg-zinc-200 dark:border-white/10 dark:bg-zinc-800">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl font-semibold text-zinc-500 dark:text-zinc-400">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
        {name}
      </h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{bio}</p>
    </div>
  );
}
