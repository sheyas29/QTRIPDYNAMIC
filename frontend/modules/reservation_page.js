import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  try {
    const response = await fetch(`${config.backendEndpoint}/reservations`);
    const data = await response.json();
    return data;
  } catch (err) {
    return null;
  }

  // Place holder for functionality to work in the Stubs
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table
  const noReservationBanner = document.getElementById("no-reservation-banner");
  const reservationTableParent = document.getElementById(
    "reservation-table-parent"
  );
  const reservationTable = document.getElementById("reservation-table");

  // Conditionally render banner or table
  if (!reservations || reservations.length === 0) {
    noReservationBanner.style.display = "block";
    reservationTableParent.style.display = "none";
    return;
  }

  noReservationBanner.style.display = "none";
  reservationTableParent.style.display = "block";

  reservations.forEach((reservation) => {
    // D/MM/YYYY format (en-IN locale)
    const bookingDate = new Date(reservation.date).toLocaleDateString("en-IN");

    // "4 November 2020, 9:32:31 pm" format
    const bookingTime = new Date(reservation.time).toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).replace(" at ", ", ");

    const row = document.createElement("tr");
    row.innerHTML = `
  <td>${reservation.id}</td>
  <td>${reservation.name}</td>
  <td>${reservation.adventureName}</td>
  <td>${reservation.person}</td>
  <td>${bookingDate}</td>
  <td>${reservation.price}</td>
  <td>${bookingTime}</td>
  <td>
    <div id="${reservation.id}">
      <a href="../detail/?adventure=${reservation.adventure}" class="reservation-visit-button">
        Visit Adventure
      </a>
    </div>
  </td>
`;

    reservationTable.appendChild(row);
  });
  //Conditionally render the no-reservation-banner and reservation-table-parent

  /*
    Iterating over reservations, adding it to table (into div with class "reservation-table") and link it correctly to respective adventure
    The last column of the table should have a "Visit Adventure" button with id=<reservation-id>, class=reservation-visit-button and should link to respective adventure page

    Note:
    1. The date of adventure booking should appear in the format D/MM/YYYY (en-IN format) Example:  4/11/2020 denotes 4th November, 2020
    2. The booking time should appear in a format like 4 November 2020, 9:32:31 pm
  */
}

export { fetchReservations, addReservationToTable };
