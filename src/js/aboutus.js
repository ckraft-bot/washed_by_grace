/**
 * @file aboutus.js
 * @description This file sets up the service slides and counter boxes for the "About Us" section of the page.
 */

// Counter Boxes
const counterBoxesData = [
  {
    id: "business-counter",
    number: 1,
    text: "Years in Business",
  },
  {
    id: "vehicles-counter",
    number: 100,
    text: "Vehicles Detailed",
  },
  {
    id: "customers-counter",
    number: 100,
    text: "Repeat Customers",
  },
  {
    id: "reviews-counter",
    number: 20, 
    text: "5-Star Reviews",
  },
];

const counterBoxesHtml = counterBoxesData.map((cb) => {
  const id = cb.id ? cb.id : ``;
  const number = cb.number ? cb.number : ``;
  const text = cb.text ? cb.text : ``;
  const output =
    `<div id="${id}" class="counter-widget col-6 col-lg-3">
      <div class="shadow-sm rounded p-4 bg-secondary text-bg-secondary h-100 d-flex flex-column justify-content-center">
        <div class="counter-container">
          <div class="counter-head fs-3">
            <span class="counter-number">${number}</span>+
          </div>
        </div>
        <div>${text}</div>
      </div>
    </div>`;
  return output;
});

const counterBoxesElement = document.getElementById("counter-boxes");
if (counterBoxesElement) counterBoxesElement.innerHTML = counterBoxesHtml.join("");

// Animate counters
const reasonCounter = document.querySelectorAll(`.counter-number`);
reasonCounter.forEach(reason => {
  if (reason) countWhenVisible(reason, reason.innerHTML, 1000);
})

function countWhenVisible(element, targetCount, speed) {
  let hasCounted = false;
  let startTime = null;
  let observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasCounted) {
      hasCounted = true;
      startTime = performance.now();
      let count = 0;
      let duration = speed;
      let interval = setInterval(() => {
        let elapsedTime = performance.now() - startTime;
        let progress = elapsedTime / duration;
        if (progress >= 1) {
          clearInterval(interval);
          element.innerHTML = targetCount;
        } else {
          count = Math.floor(progress * targetCount);
          element.innerHTML = count;
        }
      }, 20);
    }
  });
  if (element) observer.observe(element);
}

// Service Slides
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