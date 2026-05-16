// DOMAIN
function domainSuggest() {

  let input =
    document
      .getElementById("domainInput")
      .value
      .toLowerCase()
      .trim();

  let output =
    document.getElementById("domainOutput");

  if (!input) {
    output.innerHTML = "";
    output.classList.remove("show");
    return;
  }

  if (input.startsWith(".")) {
    input = input.slice(1);
  }

  let byTld = countries.find(c =>
    c.tld.some(t =>
      t.replace(".", "") === input
    )
  );

  if (byTld) {
    output.innerHTML = byTld.name;
    output.classList.add("show");
    return;
  }

  let byName = countries.find(c =>
    c.name.toLowerCase() === input
  );

  if (byName) {
    output.innerHTML = byName.tld[0];
    output.classList.add("show");
    return;
  }

  output.innerHTML = "Not found";
  output.classList.add("show");
}



// PHONE
function phoneSuggest() {

  let input =
    document
      .getElementById("phoneInput")
      .value
      .toLowerCase()
      .trim();

  let output =
    document.getElementById("phoneOutput");

  if (!input) {
    output.innerHTML = "";
    output.classList.remove("show");
    return;
  }

  let clean = input.replace("+", "");

  if (!isNaN(clean)) {

    let matches = countries.filter(c =>
      c.code.replace("+", "") === clean
    );

    if (matches.length === 1) {

      output.innerHTML = matches[0].name;

    } else if (matches.length > 1) {

      output.innerHTML = `
        <div>
          <b>Countries using +${clean}:</b>
        </div>

        <ul>
          ${matches.map(c =>
            `<li>${c.name}</li>`
          ).join("")}
        </ul>
      `;

    } else {

      output.innerHTML = "Not found";

    }

    output.classList.add("show");
    return;
  }

  let byName = countries.find(c =>
    c.name.toLowerCase() === input
  );

  if (byName) {

    output.innerHTML = byName.code;
    output.classList.add("show");
    return;
  }

  output.innerHTML = "Not found";
  output.classList.add("show");
}



// MENU TOGGLE
function toggleMenu() {

  document
    .getElementById("menuDropdown")
    .classList
    .toggle("show");
}



// SHOW REGION
function showRegion(regionName) {

  let region = [];

  if (regionName === "europe") {
    region = europeCountries;
  }

  else if (regionName === "northAmerica") {
    region = northAmericaCountries;
  }

  else if (regionName === "middleEast") {
    region = middleEastCountries;
  }

  else if (regionName === "latinAmerica") {
    region = latinAmericaCountries;
  }

  else if (regionName === "africa") {
    region = africaCountries;
  }

  else if (regionName === "asia") {
    region = asiaCountries;
  }

  let tableBody =
    document.getElementById("regionTableBody");

  tableBody.innerHTML = "";

  region.forEach(country => {

    tableBody.innerHTML += `
      <tr>
        <td>${country.name}</td>
        <td>${country.domain}</td>
      </tr>
    `;
  });

  document
    .getElementById("regionOverlay")
    .style.display = "flex";

  document
    .getElementById("menuDropdown")
    .classList.remove("show");
}



// CLOSE REGION
function closeRegion() {

  document
    .getElementById("regionOverlay")
    .style.display = "none";
}



// COPY DATA
function copyRegionData() {

  let rows =
    document.querySelectorAll(
      "#regionTableBody tr"
    );

  let text = "Country\tDomain\n";

  rows.forEach(row => {

    let cols = row.querySelectorAll("td");

    text +=
      cols[0].innerText +
      "\t" +
      cols[1].innerText +
      "\n";
  });

  navigator.clipboard.writeText(text);

  let btn =
    document.getElementById("copyBtn");

  btn.innerText = "Copied ✓";

  setTimeout(() => {

    btn.innerText = "Copy for Excel";

  }, 2000);
}