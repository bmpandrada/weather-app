const skeletonClass = "animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800";

export function WeatherSkeleton() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(22rem,0.9fr)]" aria-label="Loading weather">
      <div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/70 sm:p-6">
        <div className={`${skeletonClass} h-4 w-40`} />
        <div className="mt-6 flex items-center gap-4">
          <div className={`${skeletonClass} h-24 w-24`} />
          <div className="space-y-3">
            <div className={`${skeletonClass} h-14 w-32`} />
            <div className={`${skeletonClass} h-4 w-28`} />
            <div className={`${skeletonClass} h-3 w-36`} />
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className={`${skeletonClass} h-10 w-10`} />
              <div className="space-y-2">
                <div className={`${skeletonClass} h-3 w-20`} />
                <div className={`${skeletonClass} h-4 w-24`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/70 sm:p-6">
        <div className={`${skeletonClass} h-6 w-40`} />
        <div className="mt-5 space-y-3">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className={`${skeletonClass} h-12 w-12`} />
                <div className="space-y-2">
                  <div className={`${skeletonClass} h-4 w-24`} />
                  <div className={`${skeletonClass} h-3 w-16`} />
                </div>
              </div>
              <div className={`${skeletonClass} h-4 w-16`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
