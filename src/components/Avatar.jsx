/**
 * Profile photo with a soft animated glow ring and an
 * "available" status dot. Pass `available={false}` to hide the dot.
 */
function Avatar({ src, alt, available = true }) {
  return (
    <div className="relative mx-auto h-28 w-28 sm:h-32 sm:w-32">
      {/* Soft glow behind the photo */}
      <div
        aria-hidden="true"
        className="animate-float absolute -inset-2 rounded-full bg-gradient-to-tr from-accent via-purple-400 to-gold opacity-60 blur-lg"
      />

      {/* Gradient ring + photo */}
      <div className="relative h-full w-full rounded-full bg-gradient-to-tr from-accent to-gold p-[3px] -mt-[15%]">
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-full object-cover ring-4 ring-white"
        />
      </div>

      {available && (
        <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-white">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
        </span>
      )}
    </div>
  );
}

export default Avatar;
