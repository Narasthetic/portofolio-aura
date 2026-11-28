(() => {
  const imageBase = "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/";

  // Public Behance image modules, in the order published by each project.
  const projects = {
    188461523: {
      title: "Bali Alus",
      imageHeight: 1980,
      images: [
        "1223c4188461523.659ca901e4f98.png",
        "402e68188461523.659ca901e0eef.png",
        "a6ca55188461523.659ca901e420d.png",
        "f98345188461523.659ca901df583.png",
        "a4d73d188461523.659ca901dc431.png",
        "20f0bf188461523.659ca901e7cd7.png",
        "136b81188461523.659ca901e35ea.png",
        "c0a728188461523.659ca901dd02a.png",
        "3e4733188461523.659ca901dac56.png",
        "09c074188461523.659ca901d7ae5.png",
        "ce3839188461523.659ca901ddd61.png",
        "8c5234188461523.659ca901e8c5f.png",
        "a19f8f188461523.659ca901d626c.png",
        "e22965188461523.659ca901e5ba3.png",
        "643f34188461523.659ca901e1ab6.png",
        "2976cb188461523.659ca901d6e70.png",
        "b79581188461523.659ca901da037.png",
        "6d09c8188461523.659ca901d883f.png",
        "75a41e188461523.659ca901e9a96.png",
        "4a5e7d188461523.659ca901d9424.png",
        "b448e7188461523.659ca901e6ce1.png",
        "74642c188461523.659ca901db853.png",
        "de7a1d188461523.659ca901e02f8.png",
        "d90914188461523.659ca901e2809.png",
        "dfeb2c188461523.659ca901de99d.png",
      ],
    },
    218323949: {
      title: "Sambora Sade",
      imageHeight: 990,
      images: [
        "40acd9218323949.679fdca6d2460.png",
        "2abdc8218323949.679fdca6c95c5.png",
        "fd82b3218323949.679fdca6c86fa.png",
        "0fc4b8218323949.679fdca6c9b04.png",
        "2bfbf2218323949.679fdca6c7f43.png",
        "f55e3c218323949.679fdca6d02ff.png",
        "3be20c218323949.679fdca6cd8fd.png",
        "f0a1cf218323949.679fdca6cba48.png",
        "a6801b218323949.679fdca6cc6a0.png",
        "ae063b218323949.679fdca6ca8e1.png",
        "b89d67218323949.679fdca6c7445.png",
        "98ebb5218323949.679fdca6cadd7.png",
        "5b6977218323949.679fdca6ccfb3.png",
        "ae3ed1218323949.679fdca6c79f4.png",
        "a6c475218323949.679fdca6ce2b7.png",
        "7724f7218323949.679fdca6ca079.png",
        "83d5fa218323949.679fdca6cb2ce.png",
        "15da51218323949.679fdca6cc05f.png",
        "91ce65218323949.679fdca6cfe76.png",
        "fef13c218323949.679fdca6c8e65.png",
        "4ce1a0218323949.679fdca6d1648.png",
        "8541d4218323949.679fdca6d079c.png",
        "2364be218323949.679fdca6d11cc.png",
        "c2e202218323949.679fdca6cf33d.png",
        "f23d49218323949.679fdca6cf9b0.png",
        "d84a28218323949.679fdca6d1b28.png",
        "b066fe218323949.679fdca6d0cb5.png",
        "2a70db218323949.679fdca6d305a.png",
        "36106a218323949.679fdca6d1feb.png",
        "2c5afe218323949.679fdca6ce9bc.png",
        "6a6753218323949.679fdca6d6654.png",
        "46fcb4218323949.679fdca6d2bc3.png",
        "a6e839218323949.679fdca6d3519.png",
        "9c2c43218323949.679fdca6d3cc7.png",
        "5b028d218323949.679fdca6d4667.png",
        "a92b78218323949.679fdca6d4b76.png",
        "ee3b34218323949.679fdca6d4163.png",
        "af92d6218323949.679fdca6d7d2f.png",
        "e789a5218323949.679fdca6d6b76.png",
        "10be4e218323949.679fdca6d84d8.png",
        "8eb224218323949.679fdca6d705e.png",
        "9b9705218323949.679fdca6d7814.png",
        "5b7303218323949.679fdca6d6174.png",
        "a8454a218323949.679fdca6d509a.png",
      ],
    },
  };

  const root = document.getElementById("root");
  const template = document.getElementById("portfolio-project-media");
  const sections = Array.from(template.content.cloneNode(true).children);
  const [book] = sections;
  const pageArea = book.querySelector(".project-gallery__page");
  const previous = book.querySelector("#artbook-previous");
  const next = book.querySelector("#artbook-next");
  const pagePicker = book.querySelector("#artbook-page");
  const pageCount = 84;

  for (let page = 1; page <= pageCount; page++) {
    pagePicker.add(new Option(`Page ${page} / ${pageCount}`, page));
  }

  function showBookPage(page) {
    if (page < 1 || page > pageCount) return;

    pagePicker.value = String(page);
    previous.disabled = page === 1;
    next.disabled = page === pageCount;
    const image = new Image(1297, 1680);
    image.alt = `Gramedia Semesta Buku artbook, page ${page} of ${pageCount}`;
    image.decoding = "async";
    image.addEventListener("load", () => image.classList.add("artbook-page-ready"), { once: true });
    image.src = `_artbooks/semesta-buku/${String(page).padStart(2, "0")}.webp`;
    pageArea.replaceChildren(image);
  }

  previous.addEventListener("click", () => showBookPage(Number(pagePicker.value) - 1));
  next.addEventListener("click", () => showBookPage(Number(pagePicker.value) + 1));
  pagePicker.addEventListener("change", () => showBookPage(Number(pagePicker.value)));
  book.addEventListener("keydown", (event) => {
    if (event.target === pagePicker || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    showBookPage(Number(pagePicker.value) + (event.key === "ArrowLeft" ? -1 : 1));
  });

  function loadGallery(section) {
    const project = projects[section.dataset.behance];
    const images = project.images.map((filename, index) => {
      const image = new Image(1400, project.imageHeight);
      image.alt = `${project.title}, image ${index + 1} of ${project.images.length}`;
      image.loading = "lazy";
      image.decoding = "async";
      image.src = imageBase + filename;
      return image;
    });
    section.querySelector(".project-gallery__images").replaceChildren(...images);
  }

  const visibleSections = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      visibleSections.unobserve(target);
      if (target === book) {
        if (!pageArea.firstElementChild) showBookPage(Number(pagePicker.value));
      } else {
        loadGallery(target);
      }
    }
  }, { rootMargin: "240px" });

  function mountSections() {
    for (const section of sections) {
      const summary = document.getElementById(section.dataset.after);
      if (!summary || summary.nextElementSibling === section) continue;
      summary.after(section);
      visibleSections.observe(section);
    }
  }

  // The Canva renderer creates and updates the summaries after this script loads.
  new MutationObserver(mountSections).observe(root, { childList: true, subtree: true });
  mountSections();
})();
