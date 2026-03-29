function Banner({ movies }) {
  const movie = movies[Math.floor(Math.random() * movies.length)];

  if (!movie) return null;

  return (
    <div
      style={{
        height: "450px",
        backgroundImage: `url(${movie.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "flex-end",
        padding: "40px"
      }}
    >
      <h1 style={{ fontSize: "50px" }}>{movie.title}</h1>
    </div>
  );
}

export default Banner;