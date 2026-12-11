const apiKey = "249a60d27d6894f1a854b2f077407202";
const endpoint = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`;
const imgBase = "https://image.tmdb.org/t/p/w500";
const fallbackPoster = "https://via.placeholder.com/500x750/1e293b/94a3b8?text=No+Poster";
const grid = document.getElementById("movies-grid");

async function loadMovies() {
  grid.innerHTML = '<p class="status-msg">Loading movies...</p>'

  if (!apiKey || apiKey === "PUT_YOUR_TMDB_KEY_HERE") {
    grid.innerHTML = '<p class="status-msg">Add your TMDB API key in main.js first.</p>'
    return;
  }

  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const data = await res.json();
    renderMovies( data.results )
  } catch (err) {
    console.error(err)
    grid.innerHTML = '<p class="status-msg">Failed to load movies. Check your API key or network connection.</p>'
  }
}


function renderMovies(list) {
  if (!Array.isArray(list) || list.length === 0) {
    grid.innerHTML = '<p class="status-msg">No movies found.</p>';
    return;
  }
  grid.innerHTML = "";

  list.forEach((item) => {
    const title = item.title || item.original_title || "Untitled"
    const poster = item.poster_path ? `${imgBase}${item.poster_path}` : fallbackPoster;
    const rate = typeof item.vote_average === "number" ? item.vote_average.toFixed(1) : "0.0"
    const card = document.createElement("article");
    card.className = "card";
    const img = document.createElement("img");
    img.src = poster;
    img.alt = title;
    img.loading = "lazy";
    const body = document.createElement("div");
    body.className = "card-body";
    const heading = document.createElement("h2");
    heading.className = "card-title";
    heading.textContent = title;
    const badge = document.createElement("span");
    badge.className = "score";
    badge.textContent = `★ ${rate}`;

    body.append(heading, badge);
    card.append(img, body);
    grid.appendChild(card);
  });
}

loadMovies();