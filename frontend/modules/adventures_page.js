import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const params = new URLSearchParams(search);
  const cityName = params.get("city");
  
  return cityName
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  const url = `${config.backendEndpoint}/adventures?city=${city}`;
  try{
    let response = await fetch(url)
    let data = await response.json()
    console.log(data)
    return data
  }
  catch(error){
    console.log(error);
    return null;
  }

}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
    const dataContainer = document.getElementById("data");
    
    adventures.forEach((adventure) => {
    
    const colDiv = document.createElement("div");
    colDiv.className = "col-6 col-lg-3 mb-4";

    
    const anchorLink = document.createElement("a");
    anchorLink.setAttribute("id", adventure.id);
    anchorLink.href = `detail/?adventure=${adventure.id}`;

    
    const activityCard = document.createElement("div");
    activityCard.className = "activity-card";

    
    const cardImg = document.createElement("img");
    cardImg.src = adventure.image;
    cardImg.alt = adventure.name;
    activityCard.appendChild(cardImg);

   
    const detailsDiv = document.createElement("div");
    detailsDiv.className = "d-md-flex justify-content-between text-center w-100 px-2 pt-2";
    
    const namePara = document.createElement("p");
    namePara.innerText = adventure.name;
    
    const costPara = document.createElement("p");
    costPara.innerText = `₹${adventure.costPerHead}`;

    detailsDiv.appendChild(namePara);
    detailsDiv.appendChild(costPara);
    activityCard.appendChild(detailsDiv);

    
    const durationDiv = document.createElement("div");
    durationDiv.className = "d-md-flex justify-content-between text-center w-100 px-2 pb-2";
    
    const durationLabel = document.createElement("p");
    durationLabel.innerText = "Duration";
    
    const durationValue = document.createElement("p");
    durationValue.innerText = `${adventure.duration} Hours`;

    durationDiv.appendChild(durationLabel);
    durationDiv.appendChild(durationValue);
    activityCard.appendChild(durationDiv);

    
    anchorLink.appendChild(activityCard);
    colDiv.appendChild(anchorLink);
    dataContainer.appendChild(colDiv);
  });
  

}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  return list.filter((a) => a.duration >= parseInt(low) && a.duration <= parseInt(high));
  
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
    return list.filter((a) => categoryList.includes(a.category));
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods
  let filteredList = list;

  if (filters.category && filters.category.length > 0) {
    filteredList = filterByCategory(filteredList, filters.category);
  }

  if (filters.duration && filters.duration.length > 0) {
    let [low, high] = filters.duration.split('-');
    filteredList = filterByDuration(filteredList, low, high);
  }

  return filteredList;
  }



//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage
  localStorage.setItem("filters", JSON.stringify(filters));
  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object
  const stored = localStorage.getItem("filters");
  return stored ? JSON.parse(stored) : null;
  // Place holder for functionality to work in the Stubs
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  if (filters.duration) {
    document.getElementById("duration-select").value = filters.duration;
  }
  const categoriesList = document.querySelector('#category-list');
  categoriesList.innerHTML = "";

  if (filters.category && filters.category.length > 0) {
    filters.category.forEach((a) => {
      const pill = document.createElement('span');
      pill.textContent = `${a}`;
      pill.className = 'category-filter';
      
      // Create the button
      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'x';
      removeBtn.className = 'removeButton';
      
      // Inline execution pointing to a global window method
      removeBtn.setAttribute("onclick", `removePill('${a}')`);
      
      pill.appendChild(removeBtn);
      categoriesList.appendChild(pill);
    });
  }
}

export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
