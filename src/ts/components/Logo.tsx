const Logo = () => {
  return (
    <div className="flex-row-sm shrink-0">
      <span
        role="img"
        aria-label="Popcorn logo"
        className="text-4xl md:text-5xl"
      >
        🍿
      </span>
      <h1 className="text-3xl md:text-4xl font-semibold text-white">
        usePopcorn
      </h1>
    </div>
  );
};

export default Logo;
