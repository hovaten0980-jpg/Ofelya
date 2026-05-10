const catalog = [
  {
    name: "Lolli Liquid Blush",
    type: "má hồng kem",
    price: 249000,
    href: "product-lolli-liquid-blush.html",
    fit: ["má", "hồng", "tươi", "căng bóng", "đi học", "đi làm", "da sáng", "da trung bình"],
    advice: "Lolli Liquid Blush hợp khi bạn muốn gương mặt tươi hơn nhưng vẫn tự nhiên. Chất kem lỏng nhẹ, dễ tán, phù hợp đi học, đi làm hoặc makeup hằng ngày."
  },
  {
    name: "MistyNow Blurring Tint",
    type: "son tint mịn lì",
    price: 219000,
    href: "product-mistynow-blurring-tint.html",
    fit: ["son", "lì", "mịn", "lâu trôi", "tự nhiên", "đi học", "đi làm", "da sáng"],
    advice: "MistyNow Blurring Tint hợp với phong cách tự nhiên, nhẹ môi, hiệu ứng mờ mịn và bền màu. Đây là lựa chọn an toàn nếu bạn muốn son dùng hằng ngày."
  },
  {
    name: "Lolli Glow Tint",
    type: "son tint bóng",
    price: 219000,
    href: "product-lolli-glow-tint.html",
    fit: ["son", "bóng", "mọng", "căng", "dự tiệc", "trà đào", "mềm môi"],
    advice: "Lolli Glow Tint hợp nếu bạn thích môi căng mọng, bóng mượt, mềm môi nhưng vẫn có lớp tint màu."
  },
  {
    name: "Gương cầm tay OFÉLIA",
    type: "phụ kiện",
    price: 99000,
    href: "product-guong-cam-tay.html",
    fit: ["gương", "phụ kiện", "quà", "mang theo", "trang điểm"],
    advice: "Gương cầm tay OFÉLIA phù hợp để mang theo đi học, đi làm, du lịch hoặc dặm lại son trong ngày."
  },
  {
    name: "Bông Mút Mini OFÉLIA",
    type: "dụng cụ makeup",
    price: 99000,
    href: "product-bong-mut-mini.html",
    fit: ["bông", "mút", "tán", "má", "kem", "nền", "cánh mũi", "khóe mắt"],
    advice: "Bông Mút Mini OFÉLIA hợp để tán sản phẩm dạng lỏng ở vùng nhỏ, giúp lớp makeup đều hơn ở cánh mũi, khóe mắt và khóe miệng."
  }
];

const formatPrice = (value) => new Intl.NumberFormat("vi-VN").format(value) + "đ";

const chatbox = document.querySelector(".chatbox");
const chatToggle = document.getElementById("chatToggle");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const quickReplies = document.querySelectorAll(".quick-replies button");
const mobileChatQuery = window.matchMedia("(max-width: 620px)");
const openChatCta = document.getElementById("openChatCta");

function syncMobileChatState() {
  if (!chatbox || !chatToggle) return;
  if (mobileChatQuery.matches) {
    chatbox.classList.add("is-collapsed");
    chatToggle.setAttribute("aria-expanded", "false");
  }
}

function addMessage(text, sender = "bot") {
  if (!chatMessages) return null;
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}

function showTypingThenReply(reply) {
  const typing = addMessage("Đang phân tích nhu cầu của bạn...", "bot typing");
  window.setTimeout(() => {
    if (typing) typing.remove();
    addMessage(reply);
  }, 520);
}

function getAdvice(question) {
  const normalized = question.toLowerCase();
  const matched = catalog
    .map((item) => {
      const score = item.fit.reduce((total, keyword) => total + (normalized.includes(keyword) ? 1 : 0), 0);
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score);

  if (normalized.includes("giá") || normalized.includes("bao nhiêu") || normalized.includes("bảng giá")) {
    return "Bảng giá hiện tại:\n" + catalog.map((item) => `• ${item.name}: ${formatPrice(item.price)}`).join("\n");
  }

  if (normalized.includes("300") || normalized.includes("ngân sách") || normalized.includes("tiết kiệm") || normalized.includes("combo")) {
    return "Với ngân sách dưới 300K, mình gợi ý:\n• MistyNow Blurring Tint: 219.000đ nếu thích son mịn lì.\n• Lolli Glow Tint: 219.000đ nếu thích môi bóng mọng.\n• Lolli Liquid Blush: 249.000đ nếu muốn gương mặt tươi hơn.\nPhụ kiện gương hoặc bông mút là 99.000đ, hợp mua thêm khi muốn đủ bộ.";
  }

  if (normalized.includes("da sáng")) {
    return "Da sáng thường hợp các tông hồng đào, hồng phớt hoặc cam nhẹ. Bạn có thể bắt đầu với MistyNow Blurring Tint cho môi tự nhiên, rồi thêm Lolli Liquid Blush để tạo má trong trẻo.";
  }

  if (normalized.includes("da ngăm") || normalized.includes("da tối")) {
    return "Da ngăm nên ưu tiên tông đỏ gạch, cam đất, nâu đào hoặc hồng trầm. Nếu muốn môi rõ màu nhưng vẫn dễ dùng, MistyNow Blurring Tint hoặc Lolli Glow Tint sẽ hợp hơn.";
  }

  if (normalized.includes("bóng") || normalized.includes("mọng") || normalized.includes("căng")) {
    return "Nếu bạn thích môi bóng và căng mọng, chọn Lolli Glow Tint. Sản phẩm có giá 219.000đ, hợp makeup hẹn hò, đi chơi hoặc khi muốn gương mặt mềm hơn.";
  }

  if (normalized.includes("đổi trả") || normalized.includes("hoàn tiền") || normalized.includes("chính sách")) {
    return "Bạn có thể xem chính sách ở footer. Tóm tắt nhanh: đổi trả cần thông báo trong 48 giờ nếu giao sai, thiếu hàng hoặc hư hỏng vận chuyển; hoàn tiền thường xử lý trong 03-05 ngày làm việc sau khi kiểm tra sản phẩm.";
  }

  if (matched[0].score > 0) {
    return `${matched[0].advice}\nGiá: ${formatPrice(matched[0].price)}.\nTrang chi tiết: ${matched[0].href}`;
  }

  return "Để mình tư vấn chính xác hơn, bạn cho mình biết 3 ý nhé: tone da của bạn, bạn thích môi lì hay bóng, và ngân sách khoảng bao nhiêu. Nếu muốn lựa chọn nhanh, MistyNow hợp tự nhiên, Lolli Glow hợp môi bóng, Lolli Liquid Blush hợp má ửng tươi.";
}

if (chatToggle && chatbox) {
  chatToggle.addEventListener("click", () => {
    chatbox.classList.toggle("is-collapsed");
    chatToggle.setAttribute("aria-expanded", String(!chatbox.classList.contains("is-collapsed")));
  });
}

if (chatClose && chatbox && chatToggle) {
  chatClose.addEventListener("click", () => {
    chatbox.classList.add("is-collapsed");
    chatToggle.setAttribute("aria-expanded", "false");
  });
}

if (openChatCta && chatbox && chatToggle && chatInput) {
  openChatCta.addEventListener("click", () => {
    chatbox.classList.remove("is-collapsed");
    chatToggle.setAttribute("aria-expanded", "true");
    chatInput.focus();
  });
}

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;
    addMessage(question, "user");
    chatInput.value = "";
    showTypingThenReply(getAdvice(question));
  });
}

quickReplies.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.dataset.question;
    addMessage(question, "user");
    showTypingThenReply(getAdvice(question));
  });
});

syncMobileChatState();
mobileChatQuery.addEventListener("change", syncMobileChatState);
