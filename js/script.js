const SHOPEE_LINK = "https://shopee.vn/1992sneaker";
const FACEBOOK_LINK = "https://www.facebook.com/profile.php?id=61575378628088";

const products = [
  {
    type: "Áo",
    name: "Áo thun oversize 1992S",
    price: "159.000đ",
    oldPrice: "199.000đ",
    desc: "Form rộng, dễ phối, phù hợp đi học, đi chơi, streetwear hằng ngày.",
    image: "images/image.png",
    badge: "Bán chạy",
    tags: ["Oversize", "Unisex", "Dễ phối"],
    link: SHOPEE_LINK
  },
  {
    type: "Giày",
    name: "Giày sneaker dáng thể thao",
    price: "219.000đ",
    oldPrice: "299.000đ",
    desc: "Êm chân, nhẹ, phối được với quần jean, kaki, short và outfit basic.",
    image: "images/11.png",
    badge: "Hot",
    tags: ["Sneaker", "Chạy bộ", "Êm chân"],
    link: SHOPEE_LINK
  },
  {
    type: "Combo",
    name: "Combo áo + giày 1992S",
    price: "Ưu đãi theo ngày",
    oldPrice: "",
    desc: "Set phối sẵn giúp khách chọn nhanh, tăng tỷ lệ chốt đơn.",
    image: "images/12.png",
    badge: "Combo",
    tags: ["Tiết kiệm", "Set phối", "Nam trẻ"],
    link: SHOPEE_LINK
  }
];

const benefits = [
  {
    icon: "🚚",
    title: "Ship toàn quốc",
    text: "Hỗ trợ giao hàng tỉnh, đóng gói kỹ trước khi gửi."
  },
  {
    icon: "✅",
    title: "Ảnh thật dễ kiểm tra",
    text: "Thông tin rõ ràng, hạn chế từ ngữ dễ vi phạm sàn."
  },
  {
    icon: "⭐",
    title: "Dễ phối đồ",
    text: "Tập trung các mẫu basic, thể thao, streetwear dễ bán."
  }
];

const productList = document.getElementById("productList");
const benefitList = document.getElementById("benefitList");

if (productList) {
  products.forEach(function(product) {
    const item = document.createElement("article");
    item.className = "product-card reveal-item";

    const tagHtml = product.tags.map(function(tag) {
      return `<span>${tag}</span>`;
    }).join("");

    const oldPriceHtml = product.oldPrice ? `<p class="old-price">${product.oldPrice}</p>` : "";

    item.innerHTML = `
      <div class="product-image">
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-info">
        <p class="product-type">${product.type}</p>
        <h3>${product.name}</h3>
        <p class="desc">${product.desc}</p>

        <div class="product-meta">
          ${tagHtml}
        </div>

        <div class="product-bottom">
          <div>
            <p class="price">${product.price}</p>
            ${oldPriceHtml}
          </div>

          <a href="${product.link}" target="_blank" class="btn btn-light small-btn">
            Hỏi mua
          </a>
        </div>
      </div>
    `;

    productList.appendChild(item);
  });
}

if (benefitList) {
  benefits.forEach(function(benefit) {
    const item = document.createElement("div");
    item.className = "benefit-card reveal-item";

    item.innerHTML = `
      <div class="benefit-icon">${benefit.icon}</div>
      <h3>${benefit.title}</h3>
      <p>${benefit.text}</p>
    `;

    benefitList.appendChild(item);
  });
}

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener("click", function(e) {
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// Animation khi cuộn tới phần tử
const animatedItems = document.querySelectorAll(".reveal, .reveal-item");

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.18
});

animatedItems.forEach(function(item, index) {
  item.style.transitionDelay = `${Math.min(index * 80, 420)}ms`;
  observer.observe(item);
});

// Hiệu ứng click nhẹ cho nút
document.querySelectorAll(".btn, .mobile-buy-bar a").forEach(function(button) {
  button.addEventListener("click", function() {
    button.classList.add("clicked");

    setTimeout(function() {
      button.classList.remove("clicked");
    }, 180);
  });
});


// Feedback mẫu: hãy thay bằng feedback thật của khách khi sử dụng bán hàng thực tế
const feedbacks = [
  {
    name: "Minh Anh",
    area: "Hà Nội",
    initials: "MA",
    text: "Áo form rộng đẹp, mặc thoải mái. Giày phối chung nhìn khá năng động.",
    product: "Áo oversize + Giày sneaker"
  },
  {
    name: "Quang Huy",
    area: "TP.HCM",
    initials: "QH",
    text: "Giày nhẹ, đi chơi và đi học đều ổn. Shop tư vấn size nhanh.",
    product: "Giày sneaker dáng thể thao"
  },
  {
    name: "Hoàng Nam",
    area: "Đà Nẵng",
    initials: "HN",
    text: "Set áo với giày dễ phối, nhìn gọn và trẻ. Đóng gói cũng chắc chắn.",
    product: "Combo áo + giày"
  }
];

const feedbackList = document.getElementById("feedbackList");

if (feedbackList) {
  feedbacks.forEach(function(feedback) {
    const item = document.createElement("article");
    item.className = "feedback-card reveal-item";

    item.innerHTML = `
      <div class="feedback-user">
        <div class="avatar">${feedback.initials}</div>
        <div>
          <strong>${feedback.name}</strong>
          <span>${feedback.area}</span>
        </div>
      </div>

      <div class="stars">★★★★★</div>
      <p class="feedback-text">“${feedback.text}”</p>
      <p class="feedback-product">${feedback.product}</p>
    `;

    feedbackList.appendChild(item);
  });
}

// Countdown FOMO trong ngày
function updateCountdown() {
  const now = new Date();
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const diff = end - now;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const h = document.getElementById("hours");
  const m = document.getElementById("minutes");
  const s = document.getElementById("seconds");

  if (h && m && s) {
    h.textContent = String(hours).padStart(2, "0");
    m.textContent = String(minutes).padStart(2, "0");
    s.textContent = String(seconds).padStart(2, "0");
  }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Thông báo đơn hàng / lượt xem dạng demo
const liveOrders = [
  { name: "Minh Anh", text: "vừa hỏi mua Giày sneaker dáng thể thao" },
  { name: "Quang Huy", text: "vừa xem Combo áo + giày 1992S" },
  { name: "Hoàng Nam", text: "vừa bấm tư vấn size áo oversize" },
  { name: "Khách tại Hà Nội", text: "vừa thêm sản phẩm vào giỏ hàng" }
];

let orderIndex = 0;

function updateLiveOrder() {
  const orderName = document.getElementById("orderName");
  const orderText = document.getElementById("orderText");

  if (!orderName || !orderText) return;

  const item = liveOrders[orderIndex % liveOrders.length];

  orderName.textContent = item.name;
  orderText.textContent = item.text;
  orderIndex++;
}

setInterval(updateLiveOrder, 4200);
updateLiveOrder();

// Popup FOMO dưới góc màn hình
const fomoPopup = document.getElementById("fomoPopup");
const popupName = document.getElementById("popupName");
const popupText = document.getElementById("popupText");

function showFomoPopup() {
  if (!fomoPopup || !popupName || !popupText) return;

  const item = liveOrders[Math.floor(Math.random() * liveOrders.length)];

  popupName.textContent = item.name;
  popupText.textContent = item.text;

  fomoPopup.classList.add("show");

  setTimeout(function() {
    fomoPopup.classList.remove("show");
  }, 3800);
}

setTimeout(showFomoPopup, 1800);
setInterval(showFomoPopup, 9500);

// Giảm dần tồn kho demo nhẹ để tạo cảm giác khan hiếm
let stock = 18;
const stockNumber = document.getElementById("stockNumber");
const stockProgress = document.getElementById("stockProgress");

function updateStockDemo() {
  if (!stockNumber || !stockProgress) return;

  if (stock > 9 && Math.random() > 0.55) {
    stock--;
  }

  stockNumber.textContent = stock;
  stockProgress.style.width = `${Math.max(30, stock * 4)}%`;
}

setInterval(updateStockDemo, 8000);

// Đưa feedback mới thêm vào animation observer
setTimeout(function() {
  document.querySelectorAll(".feedback-card").forEach(function(item) {
    item.classList.add("show");
  });
}, 300);
