/**
 * @file aboutus.js
 * @description This file sets up the service slides for the "About Us" section of the page,
 *  generating HTML content dynamically based on predefined service data.
 */

/**
 * @constant {Array<Object>} serviceSlidesData
 * @description An array of objects representing the data for each service slide.
 * @property {string} icon - The HTML string for the service icon.
 * @property {string} title - The title of the service.
 * @property {string} body - The description of the service.
 */
const serviceSlidesData = [
  {
    icon: `<i class="bx bxs-dashboard display-6"></i>`,
    title: `Interior`,
    body: `Deep clean your vehicle's interior including seats, carpets, and trim with professional-grade equipment and eco-friendly products.`,
  },
  {
    icon: `<i class="bx bx-water display-6"></i>`,
    title: `Exterior`,
    body: `Restore your vehicle's shine with hand wash, clay bar treatment, and protective sealant to maintain a pristine finish.`,
  },
  {
    icon: `<i class="bx bxs-car display-6"></i>`,
    title: `Full`,
    body: `Complete mobile detailing service combining thorough interior cleaning and exterior restoration for a like-new appearance.`,
  },
  {
    icon: `<i class="bx bx-calendar-check display-6"></i>`,
    title: `Monthly`,
    body: `Recurring maintenance plan to keep your vehicle looking showroom-ready with regular professional detailing visits.`,
  }
];

/**
 * @function generateSlideBoxesHtml
 * @description Generates HTML for each service slide based on the serviceSlidesData array.
 * @param {Array<Object>} slidesData - The array of service slide data.
 * @returns {Array<string>} An array of HTML strings for each service slide.
 */
const generateSlideBoxesHtml = (slidesData) => {
  return slidesData.map((sl) => {
    const body = sl.body ? sl.body : ``;
    const icon = sl.icon ? sl.icon : ``;
    const title = sl.title ? sl.title : ``;
    const output =
      `<li class="glide__slide h-auto">`+
        `<div class="card h-100">`+
          `<div class="card-body">`+
            `<div class="card-title text-primary fw-medium fs-5">${icon} ${title}</div>`+
            `${body}`+
          `</div>`+
        `</div>`+
      `</li>`;
    return output;
  });
};

/**
 * @constant {HTMLElement} slideBoxesElement
 * @description The DOM element where the service slides will be inserted.
 */
const slideBoxesElement = document.getElementById("service-slides");

/**
 * @description If the slideBoxesElement exists, set its innerHTML to the generated slide boxes HTML.
 */
if (slideBoxesElement) slideBoxesElement.innerHTML = generateSlideBoxesHtml(serviceSlidesData).join("");