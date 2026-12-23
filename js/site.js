(function () {
  function applyStoreLinks() {
    var config = window.LOVE_ROYALTY_STORE;
    if (!config || !config.products) {
      return;
    }
    document.querySelectorAll("[data-store-product]").forEach(function (link) {
      var key = link.getAttribute("data-store-product");
      var product = config.products[key];
      var url = (product && product.url) || config.storefront;
      if (url) {
        link.setAttribute("href", url);
      }
    });
  }

  function brandRecord(key) {
    var config = window.LOVE_ROYALTY_STORE;
    return config && config.brands ? config.brands[key] : null;
  }

  function applyBrandLinks() {
    document.querySelectorAll("[data-brand-site]").forEach(function (link) {
      var brand = brandRecord(link.getAttribute("data-brand-site"));
      if (brand && brand.url) {
        link.setAttribute("href", brand.url);
      }
    });
    document.querySelectorAll("[data-brand-courses]").forEach(function (link) {
      var brand = brandRecord(link.getAttribute("data-brand-courses"));
      if (brand && brand.coursesUrl) {
        link.setAttribute("href", brand.coursesUrl);
      }
    });
    document.querySelectorAll("[data-brand-starter]").forEach(function (link) {
      var brand = brandRecord(link.getAttribute("data-brand-starter"));
      if (brand && brand.starterUrl) {
        link.setAttribute("href", brand.starterUrl);
      }
    });
    document.querySelectorAll("[data-brand-site-slot]").forEach(function (slot) {
      var brand = brandRecord(slot.getAttribute("data-brand-site-slot"));
      if (!brand) {
        return;
      }
      if (brand.url) {
        slot.innerHTML = "";
        var label = document.createTextNode("Brand site: ");
        var link = document.createElement("a");
        link.href = brand.url;
        link.rel = "noopener noreferrer";
        link.textContent = brand.name;
        slot.appendChild(label);
        slot.appendChild(link);
      } else if (brand.placeholder) {
        slot.innerHTML = "";
        var pending = document.createTextNode("Brand site: ");
        var mark = document.createElement("span");
        mark.className = "placeholder";
        mark.textContent = brand.placeholder;
        slot.appendChild(pending);
        slot.appendChild(mark);
      }
    });
  }

  function ready() {
    applyStoreLinks();
    applyBrandLinks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }
})();
