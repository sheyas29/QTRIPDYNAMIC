import config from "../conf/index.js";

async function init() {
  let cities = await fetchCities();
  //Fetches list of all cities along with their images and description
  

  //Updates the DOM with the cities
  if (cities) {
    cities.forEach((key) => {
      addCityToDOM(key.id, key.city, key.description, key.image);
    });
  }
  
}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  const url = `${config.backendEndpoint}/cities`;
try{
  let response = await fetch(url)
  let data = await response.json()
  return data
}
catch(error){
  // console.log(error);
  return null;
}
}


function addCityToDOM(id, city, description, image) {
  const city_data = document.querySelector('#data');
  const colWrapper = document.createElement('div');
  colWrapper.className = "col-6 col-md-4 col-lg-3 mb-4";

  const a = document.createElement('a');
  a.setAttribute('id', id);
  a.href = `pages/adventures/?city=${id}`;


  const tileDiv = document.createElement('div');
  tileDiv.classList.add('tile');


  const imgElement = document.createElement('img');
  imgElement.className = "img-fluid";
  imgElement.src = image;
  imgElement.alt = city;


  const tileTextDiv = document.createElement('div');
  tileTextDiv.className = "tile-text text-center text-white";


  const cityNameTitle = document.createElement('h5');
  cityNameTitle.textContent = city;

  const cityDescriptionParagraph = document.createElement('p');
  cityDescriptionParagraph.textContent = description;

  
  tileTextDiv.appendChild(cityNameTitle);
  tileTextDiv.appendChild(cityDescriptionParagraph);

  tileDiv.appendChild(imgElement);
  tileDiv.appendChild(tileTextDiv);

  a.appendChild(tileDiv);

  colWrapper.appendChild(a);

  city_data.appendChild(colWrapper);
}

export { init, fetchCities, addCityToDOM };
