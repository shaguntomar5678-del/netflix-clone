import { useEffect, useState } from "react";
import axios from "axios";
import Row from "./Row";
import Banner from "./Banner";
import Navbar from "./Navbar.js";
import "./styles.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3001/movies")
      .then(res => setMovies(res.data));
  }, []);

  const categories = [...new Set(movies.map(m => m.category))];

  
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar setSearch={setSearch} />

      <Banner movies={movies} />

      {categories.map(cat => (
        <Row
          key={cat}
          title={cat}
          movies={filteredMovies.filter(m => m.category === cat)}
        />
      ))}
    </div>
  );
}

export default Home;