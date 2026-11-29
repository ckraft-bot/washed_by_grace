/**
 * @file src/js/testimonials.js
 * @description This file generates testimonial/review cards from Google Maps reviews.
 */

// Array of testimonial objects from Google Maps
const reviewsData = [
  {
    url: `https://maps.app.goo.gl/1NE57dpRCX5gLbw16`,
    name: `Paulisha Ray`,
    body: `Colton did a great job on my Honda Accord. Very friendly and professional. He fit me in quickly and did a wonderful job.`,
  },
  {
    url: `https://maps.app.goo.gl/guj2PtpHQiZy8XG87`,
    name: `Steve Campbell`, 
    body: `I had Colton come and work on 3 of my vehicles. He waxed my wife's CRV and put a great shine on it. Then he detailed my white Highlander and made it look great. He got all of the tree stains off the top and some other marks, and cleaned the upholstery really nice. He was able to get out all of the dirty stains. Then he got off tree stains and put a great shine on my old Chevy 1500 truck. I was pleased with his work and highly recommend Washed by Grace Mobile Detailing. Colton is a hard working honest young man and will make your cars shine too!`
  },
  {
    url: `https://maps.app.goo.gl/MbpaSErBZsKc2V6J8`,
    name: `Ethan Dean`, 
    body: `I cannot say enough good things about Colton Carrol at Washed By Grace Detailing. He detailed my car today and brought it back to showroom shine. It honestly looks better than the day I bought it. Colton was thorough from start to finish and clearly takes pride in his work. Every detail was handled with excellence. On top of that, his customer service is incredible and he is just a genuinely trustworthy guy to deal with. I have used plenty of detailers over the years and Colton is hands down the best. If you are looking for someone who does the job right and treats you well, Washed By Grace Detailing is the call. Highly recommend.`
  },
  {
    url: `https://maps.app.goo.gl/mbxfJpygDpLFJDi88`,
    name: `Kaitlyn Gary`, 
    body: `I just purchased a used car that had been through a few owners, and I really wanted it to feel like mine. Colton did an incredible job! He took his time, paid attention to every detail, and completely transformed the interior. It looks AMAZING and finally feels like my car!! So grateful for the care and quality—highly recommend Washed by Grace Mobile Detailing!`
  },
  {
    url: `https://maps.app.goo.gl/w1fyCsjMfnZicDDf7`,
    name: `John Mullis`, 
    body: `Incredible job! Wash by Grace Mobile came right to my house — I didn't have to go anywhere. They removed stains that had built up over five years and made my truck's interior look like new again. The exterior was shining like it just came off the showroom floor. Super convenient, professional, and thorough. I'll definitely be calling them again. Highly recommend for anyone in the Greenville area looking for quality detailing!`
  },
];

const reviewerPics = import.meta.glob('../assets/media/reviewers/**/*', { eager: true });
import fallBackImg from '../assets/media/logo.svg';

const reviewsHtml = reviewsData.map((rv) => {
  const {
    url = '',
    img = '',
    name = '',
    body = ''
  } = rv;
  const coverImage = reviewerPics[`../assets/media/reviewers/${img}`]?.default || fallBackImg;
  const avatar = img
    ? `<img decoding="async" loading="lazy" width="26" height="26" src="${coverImage}" alt="Google Reviewer's Photo">`
    : `<i class='bx bx-user p-1 border rounded-circle'></i>`

  const output =
  `<li class="glide__slide h-auto">`+
      `<figure class="h-100">`+
        `<figcaption class="text-center text-md-start mb-2 fw-medium">`+
          `<a href="${url}" title="5 star Google Review" rel="nofollow noopener noreferrer" target="_blank">`+
            `${avatar} ${name} &#8212; <i class="bx bxl-google"></i> <i class="bx bx-map-alt"></i>`+
          `</a>`+
        `</figcaption>`+
        `<div class="star-ratings mb-2 text-center text-md-start">`+
          `<i class="bxs-star bx"></i>`+
          `<i class="bxs-star bx"></i>`+
          `<i class="bxs-star bx"></i>`+
          `<i class="bxs-star bx"></i>`+
          `<i class="bxs-star bx"></i>`+
        `</div>`+
        `<blockquote class="blockquote">"${body}"</blockquote>`+
      `</figure>`+
    `</li>`

  return output;
});

const reviewsElement = document.getElementById(`review-slides`)
if (reviewsElement) reviewsElement.innerHTML = reviewsHtml.join(``)
