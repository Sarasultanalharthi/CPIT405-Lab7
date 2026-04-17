const ACCESS_KEY = "DfOfMMRC-KhcxbReC-MN43dTQEkMGnY2NJ4FVTK1Svg";

const searchInput = document.getElementById("searchInput");
const xhrBtn = document.getElementById("xhrBtn");
const fetchBtn = document.getElementById("fetchBtn");
const asyncBtn = document.getElementById("asyncBtn");
const gallery = document.getElementById("gallery");
const statusMsg = document.getElementById("statusMsg");

function buildURL(query) {
  return `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=8`;
}

function clearGallery() {
  gallery.innerHTML = "";
}

function showImages(results) {
  clearGallery();

  if (!results || results.length === 0) {
    statusMsg.textContent = "No images found.";
    return;
  }

  statusMsg.textContent = `${results.length} images loaded successfully.`;

  results.forEach(photo => {
    const card = document.createElement("div");
    card.className = "image-card";

    const img = document.createElement("img");
    img.src = photo.urls.small;
    img.alt = photo.alt_description || "Unsplash image";

    const text = document.createElement("p");
    text.textContent = photo.alt_description || "Unsplash Photo";

    card.appendChild(img);
    card.appendChild(text);
    gallery.appendChild(card);
  });
}

function getSearchValue() {
  const query = searchInput.value.trim();
  if (!query) {
    statusMsg.textContent = "Please enter a search word.";
    return null;
  }
  return query;
}

/* 1) XHR */
function searchUsingXHR() {
  const query = getSearchValue();
  if (!query) return;

  statusMsg.textContent = "Loading images using XHR...";
  clearGallery();

  const xhr = new XMLHttpRequest();
  xhr.open("GET", buildURL(query));
  xhr.setRequestHeader("Authorization", `Client-ID ${ACCESS_KEY}`);

  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      showImages(data.results);
    } else {
      statusMsg.textContent = "Error loading images with XHR.";
    }
  };

  xhr.onerror = function () {
    statusMsg.textContent = "Network error using XHR.";
  };

  xhr.send();
}

/* 2) Fetch with Promises */
function searchUsingFetchPromises() {
  const query = getSearchValue();
  if (!query) return;

  statusMsg.textContent = "Loading images using fetch (promises)...";
  clearGallery();

  fetch(buildURL(query), {
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`
    }
  })
    .then(response => response.json())
    .then(data => {
      showImages(data.results);
    })
    .catch(() => {
      statusMsg.textContent = "Error loading images with fetch promises.";
    });
}

/* 3) Fetch with Async/Await */
async function searchUsingAsyncAwait() {
  const query = getSearchValue();
  if (!query) return;

  statusMsg.textContent = "Loading images using fetch (async/await)...";
  clearGallery();

  try {
    const response = await fetch(buildURL(query), {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`
      }
    });

    const data = await response.json();
    showImages(data.results);
  } catch (error) {
    statusMsg.textContent = "Error loading images with async/await.";
  }
}

/* Events */
xhrBtn.addEventListener("click", searchUsingXHR);
fetchBtn.addEventListener("click", searchUsingFetchPromises);
asyncBtn.addEventListener("click", searchUsingAsyncAwait);

/* keyboard event */
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchUsingAsyncAwait();
  }
});

/* mouse event */
xhrBtn.addEventListener("mouseover", () => {
  statusMsg.textContent = "You are hovering over XHR button.";
});

fetchBtn.addEventListener("mouseover", () => {
  statusMsg.textContent = "You are hovering over Fetch Promises button.";
});

asyncBtn.addEventListener("mouseover", () => {
  statusMsg.textContent = "You are hovering over Async/Await button.";
});