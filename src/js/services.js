/**
 * @file services.js
 * @description This file sets up the alert boxes and deals slides for the webpage,
 *  generating HTML content dynamically based on predefined data.
 */

// Setup Alert Boxes

/**
 * @constant {Array<Object>} alertBoxesData
 * @description An array of objects representing the data for each alert box.
 * @property {string} body - The message to be displayed in the alert box.
 */
const alertBoxesData = [
  {
    body: `We are Open 7 days a week.`,
  },
  {
    body: `Both Appointments and Walkins are Welcome.`,
  },
  {
    body: `Special Discounts for Veterans & Military Personel, Students, and Senior Citizens.`,
  },
];

/**
 * @function generateAlertBoxHtml
 * @description Generates HTML for each alert box based on the alertBoxesData array.
 * @param {Array<Object>} boxesData - The array of alert box data.
 * @returns {Array<string>} An array of HTML strings for each alert box.
 */
const generateAlertBoxHtml = (boxesData) => {
  return boxesData.map((bx) => {
    const body = bx.body ? bx.body : ``; // Use the body if available, otherwise use an empty string
    return `<li>${body}</li>`; // Wrap the body in a list item
  });
};

/**
 * @constant {HTMLElement} alertBoxesElement
 * @description The DOM element where the alert boxes will be inserted.
 */
const alertBoxesElement = document.querySelector("#alert-boxes .card-body");

/**
 * @description If the alertBoxesElement exists, set its innerHTML to the generated alert boxes HTML.
 */
if (alertBoxesElement) alertBoxesElement.innerHTML = generateAlertBoxHtml(alertBoxesData).join("");

// Setup Deals Slides

/**
 * @constant {Array<Object>} dealsSlidesData
 * @description An array of objects representing the data for each deal slide.
 * @property {string} icon - The HTML string for the deal icon.
 * @property {string} title - The title of the deal.
 * @property {string} body - The description of the deal.
 */
const dealsSlidesData = [
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `SEDAN / COUPE`,
    body: `Interior: $130 | Exterior: $100 | Full: $200 | Monthly: $120`,
  },
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `2-ROW SUV`,
    body: `Interior: $150 | Exterior: $110 | Full: $220 | Monthly: $135`,
  },
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `3-ROW SUV`,
    body: `Interior: $170 | Exterior: $120 | Full: $240 | Monthly: $150`,
  },
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `SMALL TRUCK`,
    body: `Interior: $160 | Exterior: $130 | Full: $250 | Monthly: $155`,
  },
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `LARGE TRUCK`,
    body: `Interior: $170 | Exterior: $130 | Full: $260 | Monthly: $165`,
  },
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `XL TRUCK`,
    body: `Interior: $185 | Exterior: $140 | Full: $275 | Monthly: $175`,
  },
  {
    icon: `<i class="icon bx bxs-car display-6"></i>`,
    title: `CARGO VAN`,
    body: `Interior: $200 | Exterior: $150 | Full: $300 | Monthly: $190`,
  },
];

/**
 * @function generateDealsSlidesHtml
 * @description Generates HTML for each deal slide based on the dealsSlidesData array.
 * @param {Array<Object>} slidesData - The array of deal slide data.
 * @returns {Array<string>} An array of HTML strings for each deal slide.
 */
const generateDealsSlidesHtml = (slidesData) => {
  return slidesData.map((sl) => {
    const {
      icon = '',
      title = '',
      body = '',
    } = sl;

    const output =
      `<li class="deals-grid-item">` +
        `<div class="ag-courses_item h-100 bg-primary p-3 text-light rounded">` +
          `<div class="ag-courses-item_bg"></div>` +
          `<div class="ag-courses-item_title fs-5 fw-medium mb-2">` +
            `<div>${icon}</div>` +
            `<h4>${title}</h4>` +
          `</div>` +
          `<div class="ag-course-body">
            <p>${body}</p>
          </div>` +
        `</div>` +
      `</li>`;
    return output;
  });
};

/**
 * @constant {HTMLElement} dealsSlidesElement
 * @description The DOM element where the deals slides will be inserted.
 */
const dealsSlidesElement = document.getElementById("deals-slides");

/**
 * @description If the dealsSlidesElement exists, set its innerHTML to the generated deals slides HTML.
 */
if (dealsSlidesElement) dealsSlidesElement.innerHTML = generateDealsSlidesHtml(dealsSlidesData).join("");