const processSalesCoffee = async () => {
  const salesXmlText = await getSalesCoffee();
  const domParser = new DOMParser();
  const salesDoc = domParser.parseFromString(salesXmlText, "application/xml");
  const recordNodes = salesDoc.querySelectorAll("row");
  let tableRowsHtml = "";
  recordNodes.forEach((rec) => {
    const grab = (tag) => rec.querySelector(tag).textContent;
    tableRowsHtml += `
      <tr>
        <td class="border px-4 py-2">${grab("hour_of_day")}</td>
        <td class="border px-4 py-2">${grab("cash_type")}</td>
        <td class="border px-4 py-2">${grab("money")}</td>
        <td class="border px-4 py-2">${grab("coffee_name")}</td>
        <td class="border px-4 py-2">${grab("Time_of_Day")}</td>
        <td class="border px-4 py-2">${grab("Weekday")}</td>
        <td class="border px-4 py-2">${grab("Month_name")}</td>
        <td class="border px-4 py-2">${grab("Weekdaysort")}</td>
        <td class="border px-4 py-2">${grab("Monthsort")}</td>
        <td class="border px-4 py-2">${grab("Date")}</td>
        <td class="border px-4 py-2">${grab("Time")}</td>
      </tr>`;
  });
  let tableBody = document.querySelector("#sales tbody");
  if (!tableBody) {
    const salesTable = document.querySelector("#sales");
    tableBody = document.createElement("tbody");
    salesTable.appendChild(tableBody);
  }
  tableBody.innerHTML = tableRowsHtml;
  $("#sales").DataTable();
};
document.addEventListener("DOMContentLoaded", processSalesCoffee);