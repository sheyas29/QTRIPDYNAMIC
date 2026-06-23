import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const params = new URLSearchParams(search);
  return params.get("adventure");

  // Place holder for functionality to work in the Stubs
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try {
    const response = await fetch(
      `${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    return null;
  }
  // Place holder for functionality to work in the Stubs
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
              const a = adventure
              const name = a.name;
              const subtitle = a.subtitle;
              const images = a.images;
              const content = a.content;

              const title = document.querySelector("#adventure-name");
              title.textContent = name;

              const adventureSubtitle = document.querySelector("#adventure-subtitle");
              adventureSubtitle.textContent = subtitle;

              const gallery = document.querySelector("#photo-gallery");
              images.forEach((img) => {
                const holder = document.createElement("div");
                const image = document.createElement("img");
                image.className = "activity-card-image";
                image.src = `${img}`;
                holder.appendChild(image);
                gallery.appendChild(holder);
              });

              const adventureContent = document.querySelector("#adventure-content");
              adventureContent.textContent = content;
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  const photoGallery = document.getElementById("photo-gallery");

  photoGallery.innerHTML = `
    <div id="adventure-carousel" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-inner" id="carousel-inner"></div>

      <button
        class="carousel-control-prev"
        type="button"
        data-bs-target="#adventure-carousel"
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>

      <button
        class="carousel-control-next"
        type="button"
        data-bs-target="#adventure-carousel"
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
  `;

  const carouselInner = document.getElementById("carousel-inner");

  for (let i = 0; i < images.length; i++) {
    const item = document.createElement("div");
    item.className = i === 0 ? "carousel-item active" : "carousel-item";

    const img = document.createElement("img");
    img.src = images[i];
    img.className = "d-block w-100 activity-card-image";
    img.alt = "Adventure image";

    item.appendChild(img);
    carouselInner.appendChild(item);
  }
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  const soldOut = document.getElementById("reservation-panel-sold-out");
  const available = document.getElementById("reservation-panel-available");

  if (adventure.available) {
    soldOut.style.display = "none";
    available.style.display = "block";
    document.getElementById("reservation-person-cost").textContent = adventure.costPerHead;
  } else {
    available.style.display = "none";
    soldOut.style.display = "block";
  }

}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  const totalCost = adventure.costPerHead * persons;
  document.getElementById("reservation-cost").textContent = totalCost;
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  const form = document.getElementById("myForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector("input[name='name']").value;
    const date = document.querySelector("input[name='date']").value;
    const person = document.querySelector("input[name='person']").value;

    try {
      const response = await fetch(`${config.backendEndpoint}/reservations/new`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // ← changed
        body: JSON.stringify({                            // ← changed
          name, date, person, adventure: adventure.id
        }),
      });

      if (response.ok) {
        alert("Success!");
        window.location.reload();
      } else {
        alert("Failed!");
      }
    } catch (err) {
      alert("Failed!");
    }
  });
}


//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  const banner = document.getElementById("reserved-banner");
  banner.style.display = adventure.reserved ? "block" : "none";
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
