// ! Lab 7 DOM Rendering  
let inp = document.querySelector("input");
let myMovieList = document.querySelector("ul");
let filterInput = document.querySelector("#filter");
let historyCard = document.querySelector("#movieHistoryCard");

// *  Movie history stored as an object: { "harry potter": 3, "spiderman": 1 }
let movieHistory = JSON.parse(localStorage.getItem("movieHistory")) || {};
let movieList = JSON.parse(localStorage.getItem("movieList")) || [];

renderMovieList();
renderHistoryTable();

// * Save everything to local storage
function saveToLocalStorage() {
  localStorage.setItem("movieHistory", JSON.stringify(movieHistory));
  localStorage.setItem("movieList", JSON.stringify(movieList));
}

function clearInput() {
  inp.value = "";
}

// *Clear only the movie list (not history)
function clearMovies() {
  movieList = [];
  renderMovieList();
  saveToLocalStorage();
}

// *Add a movie
function addMovie() {
  let userTypedText = inp.value.trim();
  if (userTypedText === "") {
    alert("Please type a movie name!");
    return;
  }

  let lowered = userTypedText.toLowerCase();

  // * If movie already exists, increase watched count
  if (movieHistory[lowered]) {
    movieHistory[lowered]++;
  } else {
    movieHistory[lowered] = 1;
    movieList.push(lowered);
  }

  clearInput();
  renderMovieList();
  renderHistoryTable();
  saveToLocalStorage();
}

// *Re-draw the list in the <ul>
function renderMovieList() {
  myMovieList.innerHTML = "";
  movieList.forEach((movie) => {
    let li = document.createElement("li");
    li.className = "list-group-item";
    li.innerText = movie;
    myMovieList.appendChild(li);
  });
}

// * Filtering the movie list
filterInput.addEventListener("input", () => {
  let text = filterInput.value.toLowerCase();
  let items = document.querySelectorAll("ul li");
  items.forEach((item) => {
    if (item.innerText.toLowerCase().includes(text)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});

// * Make & draw the history table
function renderHistoryTable() {
  historyCard.innerHTML = ""; // wipe placeholder
  let table = document.createElement("table");
  table.className = "table table-bordered";

  table.innerHTML = `
    <tr>
      <th>Title</th>
      <th>Watched</th>
    </tr>
  `;

  for (let movie in movieHistory) {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${movie}</td>
      <td>${movieHistory[movie]}</td>
    `;
    table.appendChild(row);
  }

  historyCard.appendChild(table);
}
