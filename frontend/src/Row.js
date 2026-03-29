function Row({ title, movies }) {

  const deleteMovie = async (id) => {
    await fetch(`http://localhost:3001/movies/${id}`, {
      method: "DELETE"
    });
    window.location.reload();
  };

  const updateMovie = async (movie) => {
    const updated = {
      ...movie,
      title: movie.title + " Updated"
    };

    await fetch(`http://localhost:3001/movies/${movie.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updated)
    });

    window.location.reload();
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      <div
        className="row-posters"
        style={{
          display: "flex",
          overflowX: "scroll",
          padding: "20px"
        }}
      >
        {movies.map(movie => (
         <div key={movie.id} style={{ marginRight: "15px" }}>

            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "160px",
                height: "240px",
                objectFit: "cover"
              }}
            />

            
            <div>
              <button onClick={() => deleteMovie(movie.id)}>
                Delete
              </button>

              <button onClick={() => updateMovie(movie)}>
                Edit
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Row;