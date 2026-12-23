/**
 * Single config for outbound URLs.
 * - Paid workbook buy buttons: products.<key>.url
 * - Brand websites: brands.<key>.url
 *
 * Swap a value here and every matching link on the site updates.
 * Leave a brand url as null to keep its marked placeholder visible.
 *
 * Current live store:
 * https://whop.com/the-witch-ology-and-alchemy-institution
 */
window.LOVE_ROYALTY_STORE = {
  storefront: "https://whop.com/the-witch-ology-and-alchemy-institution",
  products: {
    "repair-ritual": {
      name: "The Repair Ritual: Self-Guided Couples Workbook",
      price: "$37",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution"
    },
    "casting-the-circle": {
      name: "Casting the Circle: Ritual Grammar I Starter Workbook",
      price: "$29",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution"
    },
    "rewire-gently": {
      name: "Rewire Gently: Self-Guided Workbook for Habits, Attention & Kind Restarts",
      price: "$24",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution"
    },
    "awakened-parenting-vol-1": {
      name: "Awakened Parenting: Volume I Family Workbook",
      price: "$24",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution"
    }
  },
  brands: {
    "enlightened-academy": {
      name: "The Enlightened Academy",
      url: "https://www.the-enlightened-academy.com/",
      coursesUrl: "https://www.the-enlightened-academy.com/our-courses-workshops",
      placeholder: null
    },
    "couples": {
      name: "Couples Guide 2 Life",
      url: "https://www.thecouplesguide2life.com/",
      coursesUrl: null,
      placeholder: null
    },
    "fifth-vibration": {
      name: "The Fifth Vibration",
      url: "https://www.the-fifth-vibration.com/",
      coursesUrl: null,
      placeholder: null
    },
    "talking-controversial": {
      name: "Talking Controversial",
      url: "https://www.talkingcontroversial.com/",
      coursesUrl: null,
      placeholder: null
    },
    "witch-ology": {
      name: "Witch-Ology & Alchemy Institute",
      url: "https://www.witch-ology.com/",
      coursesUrl: null,
      starterUrl: "https://www.witch-ology.com/join-witch-ology-101",
      placeholder: null
    }
  }
};
