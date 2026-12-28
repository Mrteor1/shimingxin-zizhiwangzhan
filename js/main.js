// ========== 节目筛选（只在节目页生效，其他页面自动跳过） ==========
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector("#programSearch");
const programCards = document.querySelectorAll(".program-card");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");

if (searchInput && resultCount && emptyState) {
  let activeFilter = "all";
  let searchKeyword = "";

  function updatePrograms() {
    let visibleCount = 0;

    programCards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const searchText = card.dataset.search.toLowerCase();

      const matchFilter =
        activeFilter === "all" || tags.includes(activeFilter);

      const matchSearch =
        searchKeyword === "" || searchText.includes(searchKeyword);

      const shouldShow = matchFilter && matchSearch;

      card.style.display = shouldShow ? "" : "none";

      if (shouldShow) {
        visibleCount++;
      }
    });

    resultCount.textContent = `共找到 ${visibleCount} 个节目`;
    emptyState.hidden = visibleCount !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      updatePrograms();
    });
  });

  searchInput.addEventListener("input", (event) => {
    searchKeyword = event.target.value.trim().toLowerCase();
    updatePrograms();
  });

  updatePrograms();
}

// ========== 照片墙：只需要改下面三个数组 ==========

// 见面会照片：照片放在 images/meet/ 里
const meetPhotos = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
  "17.jpg",
  "18.jpg",
  "19.jpg",
  "20.jpg",
  "21.jpg",
  "22.jpg",
  "23.jpg",
  "24.jpg",
  "25.jpg"
];

// 相关活动照片：照片放在 images/events/ 里
const eventPhotos = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
  "17.jpg",
  "18.jpg",
  "19.jpg",
  "20.jpg",
  "21.jpg",
  "22.jpg",
  "23.jpg",
  "24.jpg",
  "25.jpg",
  "26.jpg",
  "27.jpg",
  "28.jpg",
  "29.jpg",
  "30.jpg",
  "31.jpg",
  "32.jpg",
  "33.jpg",
  "34.jpg",
  "35.jpg",
  "36.jpg",
  "37.jpg",
  "38.jpg",
  "39.jpg",
  "40.jpg",
  "41.jpg",
  "42.jpg",
  "43.jpg",
  "44.jpg",
  "45.jpg",
  "46.jpg",
  "47.jpg",
  "48.jpg",
  "49.jpg",
  "50.jpg",
  "51.jpg",
  "52.jpg",
  "53.jpg",
  "54.jpg",
  "55.jpg",
  "56.jpg",
  "57.jpg",
  "58.jpg",
  "59.jpg",
  "60.jpg",
  "61.jpg",
  "62.jpg",
  "63.jpg",
  "64.jpg",
  "65.jpg",
  "66.jpg",
  "67.jpg",
  "68.jpg",
  "69.jpg",
  "70.jpg",
  "71.jpg",
  "72.jpg",
  "73.jpg"
];

// 节目照片：照片放在 images/programs/ 里
const programPhotos = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
  "17.jpg",
  "18.jpg",
  "19.jpg",
  "20.jpg",
  "21.jpg",
  "22.jpg",
  "23.jpg",
  "24.jpg",
  "25.jpg",
  "26.jpg",
  "27.jpg",
  "28.jpg",
  "29.jpg",
  "30.jpg"
];

// ========== 下面不用改 ==========

function renderGallery(containerId, folder, photos) {
  const container = document.getElementById(containerId);
  if (!container) return;

  photos.forEach((photo) => {
    const figure = document.createElement("figure");
    figure.className = "photo-item";

    const img = document.createElement("img");
    img.src = `images/${folder}/${photo}`;
    img.alt = "照片";
    img.dataset.full = `images/${folder}/${photo}`;

    figure.appendChild(img);
    container.appendChild(figure);
  });
}

renderGallery("meetGallery", "meet", meetPhotos);
renderGallery("eventsGallery", "events", eventPhotos);
renderGallery("programsGallery", "programs", programPhotos);

// 图片放大
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightboxImg");
const lightboxClose = document.querySelector("#lightboxClose");

document.querySelectorAll(".photo-item img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.dataset.full || img.src;
    lightbox.classList.add("show");
  });
});

function closeLightbox() {
  lightbox.classList.remove("show");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

