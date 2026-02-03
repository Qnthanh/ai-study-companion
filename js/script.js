/*
  Giải thích:
  - Lắng nghe sự kiện submit của form.
  - Phân tích môn học + số giờ để tạo gợi ý học tập.
  - Hiển thị phản hồi thân thiện như một trợ lý học tập.
*/
const form = document.getElementById("study-form");
const result = document.getElementById("result");

const subjectMap = {
  math: "Toán",
  literature: "Văn",
  english: "Anh",
};

const studyTips = {
  math: [
    "Ôn lại công thức trọng tâm trước khi làm bài tập.",
    "Làm từ dễ đến khó để tăng tự tin.",
    "Ghi chú lỗi sai thường gặp để tránh lặp lại.",
  ],
  literature: [
    "Đọc lại tác phẩm và gạch ý chính bằng sơ đồ tư duy.",
    "Viết dàn ý trước khi làm bài nghị luận.",
    "Học thuộc dẫn chứng tiêu biểu theo từng chủ đề.",
  ],
  english: [
    "Ôn từ vựng theo cụm từ và đặt câu minh họa.",
    "Nghe 10-15 phút mỗi ngày để cải thiện phản xạ.",
    "Luyện ngữ pháp bằng bài tập ngắn, đều đặn.",
  ],
};

const timeStrategies = (hours) => {
  if (hours < 1) {
    return {
      plan: "Dành thời gian ngắn nhưng tập trung cao độ.",
      schedule: [
        "15 phút ôn lại kiến thức cũ.",
        "25 phút làm bài tập/đọc tài liệu.",
        "5 phút tổng kết và ghi chú.",
      ],
    };
  }

  if (hours <= 2) {
    return {
      plan: "Chia thời gian thành 2 chặng để tránh mệt.",
      schedule: [
        "30 phút ôn kiến thức nền.",
        "45 phút luyện bài tập/chủ đề chính.",
        "15 phút xem lại lỗi và ghi chú.",
      ],
    };
  }

  return {
    plan: "Bạn có nhiều thời gian, hãy học theo chu kỳ sâu - nghỉ - ôn.",
    schedule: [
      "45 phút học kiến thức mới.",
      "10 phút nghỉ ngắn.",
      "40 phút luyện bài tập nâng cao.",
      "15 phút tổng kết và lập kế hoạch cho ngày mai.",
    ],
  };
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const subjectKey = document.getElementById("subject").value;
  const hours = Number.parseFloat(document.getElementById("hours").value);

  if (!name || !subjectKey || Number.isNaN(hours) || hours <= 0) {
    result.innerHTML = "<p>Hãy điền đầy đủ thông tin để mình tạo kế hoạch nhé!</p>";
    return;
  }

  const subjectLabel = subjectMap[subjectKey];
  const tips = studyTips[subjectKey];
  const strategy = timeStrategies(hours);

  result.innerHTML = `
    <h2>Xin chào ${name}!</h2>
    <p>
      Mình là trợ lý học tập của bạn. Với <strong>${hours} giờ</strong> rảnh mỗi ngày
      cho môn <strong>${subjectLabel}</strong>, đây là kế hoạch gợi ý:
    </p>
    <p><strong>Chiến lược:</strong> ${strategy.plan}</p>
    <p><strong>Lịch học gợi ý:</strong></p>
    <ul>
      ${strategy.schedule.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <p><strong>Mẹo học nhanh:</strong></p>
    <ul>
      ${tips.map((tip) => `<li>${tip}</li>`).join("")}
    </ul>
    <p>Chúc bạn học tốt! Nếu cần hỗ trợ thêm, cứ quay lại đây nhé.</p>
  `;
});
