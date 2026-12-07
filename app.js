(() => {
  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzysLLH-IWicCkSl7_XmW_zYsyngt0xvgj2Io-6WGuMsAQ9ITzOSOqplub2egovhb-R/exec";
  const isConfigured =
    /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(SCRIPT_URL);
  const form = document.getElementById("attendance-form");
  const nameInput = document.getElementById("student-name");
  const classInput = document.getElementById("student-class");
  const status = document.getElementById("app-status");
  const lesson = document.getElementById("lesson-area");
  const lessonHero = document.getElementById("lesson-hero");
  const attendanceCard = document.getElementById("attendance-card");
  const lessonChoice = document.getElementById("lesson-choice");
  const websiteLessonContent = document.getElementById(
    "website-lesson-content",
  );
  const formLessonContent = document.getElementById("form-lesson-content");
  const lessonNav = document.querySelector(".lesson-nav");
  const answerFields = [...document.querySelectorAll("[data-answer]")];
  const websiteCode = document.getElementById("website-code");
  const codeHighlight = document.getElementById("code-highlight");
  const websitePreview = document.getElementById("website-preview");
  const lineNumbers = document.getElementById("code-line-numbers");
  const codeCharacterCount = document.getElementById("code-character-count");
  const codeEditorStatus = document.getElementById("code-editor-status");
  const runCodeButton = document.getElementById("run-code");
  const copyCodeButton = document.getElementById("copy-code");
  const saveLabel = document.getElementById("save-label");
  const saveIndicator = document.getElementById("save-indicator");
  const finishButton = document.getElementById("finish-lesson");
  const codingTitle = document.getElementById("coding-title");
  const codingInstructions = document.getElementById("coding-instructions");
  const previewTitle = document.getElementById("preview-title");
  const SESSION_STORAGE_KEY = "ha-thanh-bai23-progress-v1";
  const CHECKIN_KEYS_STORAGE_KEY = "ha-thanh-checkin-keys-v1";
  const pendingRequests = new Map();
  const FORM_QUIZ_QUESTIONS = [
    {
      prompt: "Muốn nhập mật khẩu với ký tự được che, nên chọn type nào?",
      options: [
        'type="text"',
        'type="password"',
        'type="email"',
        'type="number"',
      ],
      answer: "B",
      explanation: 'type="password" hiển thị ký tự đã nhập dưới dạng được che.',
    },
    {
      prompt:
        "Trong một nhóm lựa chọn chỉ được chọn một phương án, nên dùng gì?",
      options: ["checkbox", "radio", "textarea", "file"],
      answer: "B",
      explanation: "Các radio có cùng name tạo nhóm chỉ chọn một phương án.",
    },
    {
      prompt: "Thẻ nào tạo danh sách lựa chọn, thường chứa các option?",
      options: ["<select>", "<label>", "<button>", "<textarea>"],
      answer: "A",
      explanation: "<select> chứa các lựa chọn được khai báo bằng <option>.",
    },
    {
      prompt: "Thẻ nào phù hợp để nhập lý do gồm nhiều dòng?",
      options: ["<input type=text>", "<textarea>", "<option>", "<button>"],
      answer: "B",
      explanation: "<textarea> dành cho nội dung văn bản có thể nhiều dòng.",
    },
    {
      prompt: "Thuộc tính nào yêu cầu người dùng nhập trước khi gửi?",
      options: ["placeholder", "value", "required", "id"],
      answer: "C",
      explanation: "required bật kiểm tra bắt buộc của trình duyệt.",
    },
  ];
  const revealTargets = [
    ...document.querySelectorAll(
      ".hero, .attendance-card, .activity-card, .subactivity, .question-card, .example-card",
    ),
  ];
  let revealObserver = null;
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    revealTargets.forEach((target) => {
      target.classList.add("reveal");
      revealObserver.observe(target);
    });
  }
  const codeTokenPattern =
    /(&lt;!--[\s\S]*?--&gt;|&lt;!doctype\b[^&]*(?:&gt;|$)|&lt;\/?[a-z][\w-]*|&gt;|&quot;.*?&quot;|'[^'\n]*'|\b(?:const|let|var|function|return|if|else|new|document|true|false)\b|\b\d+(?:\.\d+)?\b)/gi;
  const STARTER_WEBSITE_CODE = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Trường THPT Hà Thành</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; color: #233047; background: #f5f7fc; }
    header { padding: 18px 8%; display: flex; justify-content: space-between; background: white; }
    header a { color: #5446c8; font-weight: bold; text-decoration: none; }
    .hero { padding: 48px 8%; color: white; background: linear-gradient(120deg, #5547cc, #8978ed); }
    h1 { margin: 0 0 12px; font-size: 34px; }
    main { padding: 28px 8%; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
    article { padding: 20px; border-radius: 14px; background: white; box-shadow: 0 6px 20px #33415512; }
    article span { font-size: 26px; }
    button { padding: 11px 16px; border: 0; border-radius: 9px; color: white; background: #ef9253; cursor: pointer; }
    footer { padding: 20px 8%; color: #64748b; background: white; }
  </style>
</head>
<body>
  <header><a href="#">THPT HÀ THÀNH</a><a href="#hoat-dong">Hoạt động trường</a></header>
  <section class="hero">
    <h1>Chào mừng đến với Hà Thành!</h1>
    <p>Nơi chắp cánh những ước mơ và ý tưởng sáng tạo.</p>
  </section>
  <main id="hoat-dong">
    <h2>Khám phá trường mình</h2>
    <div class="cards">
      <article><span>📚</span><h3>Góc học tập</h3><p>Tài liệu và kiến thức dành cho học sinh.</p></article>
      <article><span>🎨</span><h3>Hoạt động</h3><p>Cùng nhìn lại những khoảnh khắc đáng nhớ.</p></article>
      <article><span>📅</span><h3>Lịch học</h3><p>Cập nhật lịch học và thông báo của trường.</p></article>
    </div>
    <p id="notice">Thử bấm nút sau khi sửa mã JavaScript nhé!</p>
    <button id="hello-button">Gửi lời chào</button>
  </main>
  <footer>Trường THPT Hà Thành · Học tập, kết nối, sáng tạo</footer>
  <script>
    document.getElementById("hello-button").addEventListener("click", () => {
      document.getElementById("notice").textContent = "Chúc em có một ngày học tập thật vui!";
    });
  <\/script>
</body>
</html>`;
  const FORM_STARTER_CODE = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Đăng ký câu lạc bộ</title>
  <style>
    * { box-sizing: border-box; }
    body { max-width: 620px; margin: 32px auto; padding: 0 18px; font-family: Arial, sans-serif; color: #233047; background: #f5f7fc; }
    form { display: grid; gap: 14px; padding: 24px; border-radius: 14px; background: white; box-shadow: 0 6px 24px #33415518; }
    label { display: grid; gap: 6px; font-weight: 700; }
    input, select, textarea, button { width: 100%; padding: 10px 12px; border: 1px solid #cbd1df; border-radius: 8px; font: inherit; }
    button { border: 0; color: white; background: #5946d2; cursor: pointer; }
    #message { color: #18764f; }
  </style>
</head>
<body>
  <h1>Đăng ký câu lạc bộ</h1>
  <p>Điền thông tin để nhà trường biết em muốn tham gia hoạt động nào.</p>
  <form id="club-form">
    <label>Họ và tên
      <input name="name" type="text" autocomplete="name" required>
    </label>
    <label>Lớp
      <input name="class" type="text" required>
    </label>
    <label>Địa chỉ email
      <input name="email" type="email" required>
    </label>
    <label>Câu lạc bộ muốn tham gia
      <select name="club" required>
        <option value="">Chọn câu lạc bộ</option>
        <option value="science">Khoa học</option>
        <option value="art">Mỹ thuật</option>
        <option value="sport">Thể thao</option>
      </select>
    </label>
    <label>Lý do em muốn tham gia
      <textarea name="reason" rows="3"></textarea>
    </label>
    <button type="submit">Gửi đăng ký thử</button>
    <p id="message" aria-live="polite"></p>
  </form>
  <script>
    document.getElementById("club-form").addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("message").textContent = "Biểu mẫu hoạt động tốt! Đây chỉ là bản chạy thử, dữ liệu chưa được gửi.";
    });
  <\/script>
</body>
</html>`;
  let activeLesson = lessonChoice.value;
  let activeSession = null;
  let studentInfo = null;
  let isSubmitted = false;
  let quizAnswers = Array(FORM_QUIZ_QUESTIONS.length).fill("");
  let quizQuestionIndex = 0;
  let quizSubmitted = false;
  let lessonStartedAt = null;
  let responseFrame = null;
  let previewTimer;

  const isTouchLayout = () =>
    window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;

  const setStatus = (message, isError = true) => {
    status.textContent = message;
    status.classList.toggle("status-success", !isError);
  };

  const createUuid = () =>
    globalThis.crypto?.randomUUID?.() ||
    "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
      const random = Math.floor(Math.random() * 16);
      return (character === "x" ? random : (random & 0x3) | 0x8).toString(16);
    });

  const getCheckinCredentials = (name, className, lessonChoice) => {
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    const signature = JSON.stringify([
      lessonChoice,
      name.toLocaleLowerCase("vi"),
      className.toLocaleUpperCase("vi"),
    ]);

    try {
      const storedValue = sessionStorage.getItem(CHECKIN_KEYS_STORAGE_KEY);
      const saved = storedValue ? JSON.parse(storedValue) : null;
      const entries =
        saved?.date === today &&
        saved.entries &&
        typeof saved.entries === "object" &&
        !Array.isArray(saved.entries)
          ? saved.entries
          : {};
      const savedCredentials = entries[signature];
      if (
        typeof savedCredentials?.checkinId === "string" &&
        typeof savedCredentials?.sessionToken === "string"
      ) {
        return savedCredentials;
      }

      const credentials = {
        checkinId: createUuid(),
        sessionToken: createUuid(),
      };
      entries[signature] = credentials;
      sessionStorage.setItem(
        CHECKIN_KEYS_STORAGE_KEY,
        JSON.stringify({ date: today, entries }),
      );
      return credentials;
    } catch (error) {
      console.error("Không thể lưu mã chống điểm danh trùng.", error);
      throw new Error(
        "Không thể lưu phiên điểm danh trên thiết bị này. Hãy bật bộ nhớ trình duyệt rồi thử lại.",
      );
    }
  };

  const persistProgress = () => {
    if (!studentInfo || (!activeSession && !isSubmitted)) return false;

    const progress = {
      version: 1,
      student: studentInfo,
      session: activeSession,
      submitted: isSubmitted,
      lessonChoice: activeLesson,
      quizVersion: 2,
      quizAnswers,
      quizSubmitted,
      lessonStartedAt,
      answers: Object.fromEntries(
        answerFields.map((field) => [field.dataset.answer, field.value]),
      ),
    };

    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(progress));
      saveLabel.textContent =
        "Bản nháp được lưu trên thiết bị này · Bài làm chỉ gửi khi em nộp";
      saveIndicator.style.background = "#51be8d";
      return true;
    } catch (error) {
      console.error("Không thể lưu bản nháp trong phiên trình duyệt.", error);
      saveLabel.textContent =
        "Không thể lưu bản nháp trên thiết bị này; đừng đóng trang";
      saveIndicator.style.background = "#d65a5a";
      return false;
    }
  };

  const clearPersistedProgress = () => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return true;
    } catch (error) {
      console.error("Không thể xóa bản nháp khỏi phiên trình duyệt.", error);
      return false;
    }
  };

  const restoreProgress = () => {
    let savedProgress;
    try {
      const savedValue = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!savedValue) return false;
      savedProgress = JSON.parse(savedValue);
    } catch (error) {
      console.error("Không thể đọc bản nháp trong phiên trình duyệt.", error);
      setStatus(
        "Không thể khôi phục bản nháp trên thiết bị này. Câu trả lời chưa được xóa.",
      );
      return false;
    }

    const validStudent =
      savedProgress?.version === 1 &&
      typeof savedProgress.student?.name === "string" &&
      typeof savedProgress.student?.className === "string";
    const validSession =
      savedProgress?.submitted === true ||
      (typeof savedProgress.session?.id === "string" &&
        typeof savedProgress.session?.token === "string");
    const validAnswers =
      savedProgress.answers &&
      typeof savedProgress.answers === "object" &&
      !Array.isArray(savedProgress.answers);

    if (!validStudent || !validSession || !validAnswers) {
      clearPersistedProgress();
      setStatus(
        "Bản nháp lưu trên thiết bị không hợp lệ. Em vui lòng điểm danh lại.",
      );
      return false;
    }

    studentInfo = savedProgress.student;
    activeLesson = savedProgress.lessonChoice === "form" ? "form" : "website";
    lessonChoice.value = activeLesson;
    applyLesson();
    resetCodeEditor();
    isSubmitted = savedProgress.submitted === true;
    activeSession = isSubmitted ? null : savedProgress.session;
    answerFields.forEach((field) => {
      const answer = savedProgress.answers[field.dataset.answer];
      if (typeof answer === "string") field.value = answer;
    });
    quizAnswers =
      savedProgress.quizVersion === 2 &&
      Array.isArray(savedProgress.quizAnswers) &&
      savedProgress.quizAnswers.length === FORM_QUIZ_QUESTIONS.length
        ? FORM_QUIZ_QUESTIONS.map((_, index) =>
            ["A", "B", "C", "D"].includes(savedProgress.quizAnswers[index])
              ? savedProgress.quizAnswers[index]
              : "",
          )
        : Array(FORM_QUIZ_QUESTIONS.length).fill("");
    quizSubmitted =
      savedProgress.quizVersion === 2 &&
      savedProgress.quizSubmitted === true &&
      quizAnswers.every((answer) => Boolean(answer));
    lessonStartedAt =
      Number.isFinite(savedProgress.lessonStartedAt) &&
      savedProgress.lessonStartedAt > 0
        ? savedProgress.lessonStartedAt
        : Date.now();
    quizQuestionIndex = 0;
    renderQuizQuestion();
    updateQuizUI();
    if (quizSubmitted) {
      renderQuizResult();
      setQuizDisabled(true);
    }

    refreshCodeEditor();
    runCode();
    updateStudentView(studentInfo.name, studentInfo.className);

    if (isSubmitted) {
      answerFields.forEach((field) => {
        field.disabled = true;
      });
      setQuizDisabled(true);
      finishButton.disabled = true;
      finishButton.innerHTML = 'Đã nộp bài <span aria-hidden="true">✓</span>';
      saveLabel.textContent =
        "Bài làm đã được lưu trong bảng tính của giáo viên";
      saveIndicator.style.background = "#51be8d";
      setStatus("Bài làm của em đã được nộp thành công.", false);
    } else {
      saveLabel.textContent =
        "Đã khôi phục bản nháp · Bài làm tự lưu trên thiết bị này";
      saveIndicator.style.background = "#51be8d";
    }
    return true;
  };

  const getResponseFrame = () => {
    if (responseFrame) return responseFrame;
    responseFrame = document.createElement("iframe");
    responseFrame.name = "ha-thanh-submission-response";
    responseFrame.title = "Kết quả gửi bài";
    responseFrame.hidden = true;
    responseFrame.setAttribute("aria-hidden", "true");
    document.body.append(responseFrame);
    window.addEventListener("message", (event) => {
      const response = event.data;
      if (
        response?.source !== "ha-thanh-bai23" ||
        typeof response.requestId !== "string"
      )
        return;
      const pending = pendingRequests.get(response.requestId);
      if (!pending) return;
      clearTimeout(pending.timeout);
      pendingRequests.delete(response.requestId);
      pending.form?.remove();
      if (response.ok) pending.resolve(response);
      else
        pending.reject(
          new Error(
            response.message || "Không thể gửi dữ liệu. Vui lòng thử lại.",
          ),
        );
    });
    return responseFrame;
  };

  const sendRequest = (payload) =>
    new Promise((resolve, reject) => {
      if (!isConfigured) {
        reject(
          new Error("Website chưa được kết nối với bảng tính của giáo viên."),
        );
        return;
      }

      const requestId =
        globalThis.crypto?.randomUUID?.() ||
        `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const timeout = setTimeout(() => {
        const pending = pendingRequests.get(requestId);
        pendingRequests.delete(requestId);
        pending?.form?.remove();
        reject(
          new Error(
            "Website chưa nhận được xác nhận. Dữ liệu có thể đã được ghi vào Google Sheet; hãy kiểm tra bảng điểm danh trước khi điểm danh lại.",
          ),
        );
      }, 30000);

      const bridgeForm = document.createElement("form");
      bridgeForm.hidden = true;
      bridgeForm.method = "post";
      bridgeForm.action = SCRIPT_URL;
      bridgeForm.target = getResponseFrame().name;
      bridgeForm.acceptCharset = "UTF-8";
      for (const [name, value] of Object.entries({
        requestId,
        payload: JSON.stringify(payload),
      })) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        bridgeForm.append(input);
      }
      pendingRequests.set(requestId, {
        resolve,
        reject,
        timeout,
        form: bridgeForm,
      });
      document.body.append(bridgeForm);
      bridgeForm.submit();
    });

  const renderQuizQuestion = () => {
    const container = document.getElementById("quiz-question-container");
    const question = FORM_QUIZ_QUESTIONS[quizQuestionIndex];
    container.replaceChildren();

    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz-question-card";
    const legend = document.createElement("legend");
    legend.textContent = question.prompt;
    fieldset.append(legend);

    question.options.forEach((option, index) => {
      const letter = String.fromCharCode(65 + index);
      const label = document.createElement("label");
      label.className = "quiz-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `form-quiz-${quizQuestionIndex}`;
      input.value = letter;
      input.checked = quizAnswers[quizQuestionIndex] === letter;
      input.disabled = quizSubmitted;
      input.required = true;
      input.addEventListener("change", () => {
        quizAnswers[quizQuestionIndex] = letter;
        updateQuizUI();
        refreshProgress();
        persistProgress();
      });
      const marker = document.createElement("span");
      marker.className = "quiz-option-letter";
      marker.textContent = letter;
      const text = document.createElement("span");
      text.textContent = option;
      label.append(input, marker, text);
      fieldset.append(label);
    });

    container.append(fieldset);
    document.getElementById("quiz-current-label").textContent =
      `CÂU ${quizQuestionIndex + 1} / ${FORM_QUIZ_QUESTIONS.length}`;
  };

  const renderQuizResult = () => {
    const result = document.getElementById("quiz-result");
    result.replaceChildren();
    const correct = FORM_QUIZ_QUESTIONS.filter(
      (question, index) => quizAnswers[index] === question.answer,
    ).length;
    const incorrect = FORM_QUIZ_QUESTIONS.length - correct;
    const score = Math.round((correct / FORM_QUIZ_QUESTIONS.length) * 10);
    const summary = document.createElement("div");
    summary.className = "quiz-score-summary";
    summary.textContent = `Kết quả: ${correct} câu đúng · ${incorrect} câu sai · ${score}/10 điểm`;
    result.append(summary);

    FORM_QUIZ_QUESTIONS.forEach((question, index) => {
      const review = document.createElement("article");
      review.className = `quiz-review-item ${
        quizAnswers[index] === question.answer ? "is-correct" : "is-incorrect"
      }`;
      const heading = document.createElement("strong");
      heading.textContent = `Câu ${index + 1} · ${
        quizAnswers[index] === question.answer ? "Đúng" : "Chưa đúng"
      }`;
      const answer = document.createElement("p");
      const correctOption =
        question.options[question.answer.charCodeAt(0) - 65];
      answer.textContent = `Em chọn ${quizAnswers[index]}; đáp án đúng ${question.answer}: ${correctOption}`;
      const explanation = document.createElement("p");
      explanation.textContent = question.explanation;
      review.append(heading, answer, explanation);
      result.append(review);
    });
    result.hidden = false;
  };

  const updateQuizUI = () => {
    const answered = quizAnswers.filter(Boolean).length;
    const progress = document.querySelector(".quiz-progress");
    document.getElementById("quiz-answered-count").textContent =
      `Đã trả lời ${answered} / ${FORM_QUIZ_QUESTIONS.length}`;
    progress.setAttribute("aria-valuenow", String(answered));
    document.getElementById("quiz-progress-bar").style.width =
      `${(answered / FORM_QUIZ_QUESTIONS.length) * 100}%`;
    document.getElementById("quiz-previous").disabled = quizQuestionIndex === 0;
    document.getElementById("quiz-next").disabled =
      quizQuestionIndex === FORM_QUIZ_QUESTIONS.length - 1;
    document.getElementById("quiz-submit").disabled =
      quizSubmitted || answered !== FORM_QUIZ_QUESTIONS.length;
    document.getElementById("quiz-status").textContent = quizSubmitted
      ? "Bài kiểm tra đã được chấm. Xem đáp án và giải thích bên dưới."
      : answered === FORM_QUIZ_QUESTIONS.length
        ? `Em đã trả lời đủ ${FORM_QUIZ_QUESTIONS.length} câu. Có thể nộp bài kiểm tra.`
        : `Còn ${FORM_QUIZ_QUESTIONS.length - answered} câu chưa trả lời.`;

    const nav = document.getElementById("quiz-question-nav");
    nav.replaceChildren();
    FORM_QUIZ_QUESTIONS.forEach((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-question-link";
      if (quizAnswers[index]) button.classList.add("is-answered");
      if (index === quizQuestionIndex)
        button.setAttribute("aria-current", "step");
      button.textContent = String(index + 1);
      button.setAttribute("aria-label", `Chuyển đến câu ${index + 1}`);
      button.addEventListener("click", () => {
        quizQuestionIndex = index;
        renderQuizQuestion();
        updateQuizUI();
      });
      nav.append(button);
    });
  };

  const setQuizDisabled = (disabled) => {
    document
      .querySelectorAll("#quiz-question-container input[type='radio']")
      .forEach((input) => {
        input.disabled = disabled;
      });
  };

  const resetQuiz = () => {
    quizAnswers = Array(FORM_QUIZ_QUESTIONS.length).fill("");
    quizQuestionIndex = 0;
    quizSubmitted = false;
    document.getElementById("quiz-result").hidden = true;
    renderQuizQuestion();
    updateQuizUI();
  };

  const updateFormActivityStatus = () => {
    document.querySelectorAll("[data-form-activity]").forEach((activity) => {
      const activityName = activity.dataset.formActivity;
      const complete =
        activityName === "quiz"
          ? quizSubmitted
          : [...activity.querySelectorAll("[data-answer]")].every((field) =>
              field.value.trim(),
            );
      const statusBadge = activity.querySelector("[data-activity-status]");
      statusBadge.textContent = complete ? "Hoàn thành" : "Chưa hoàn thành";
      statusBadge.classList.toggle("is-complete", complete);
    });
  };

  const refreshProgress = () => {
    if (activeLesson === "form") {
      updateFormActivityStatus();
      const completed = [
        ...document.querySelectorAll("[data-form-activity]"),
      ].filter((activity) =>
        activity
          .querySelector("[data-activity-status]")
          .classList.contains("is-complete"),
      ).length;
      const percent = Math.round(
        (completed / document.querySelectorAll("[data-form-activity]").length) *
          100,
      );
      document.getElementById("progress-value").textContent = `${percent}%`;
      document.getElementById("progress-bar").style.width = `${percent}%`;
      return;
    }

    const activeFields = getActiveAnswerFields();
    const filled = activeFields.filter((field) => field.value.trim()).length;
    const percent = Math.round((filled / activeFields.length) * 100);
    document.getElementById("progress-value").textContent = `${percent}%`;
    document.getElementById("progress-bar").style.width = `${percent}%`;
  };

  const getActiveAnswerFields = () =>
    answerFields.filter((field) => {
      if (field === websiteCode) return false;
      const lessonContent = field.closest("[data-lesson-content]");
      return (
        !lessonContent || lessonContent.dataset.lessonContent === activeLesson
      );
    });

  const starterCode = () =>
    activeLesson === "form" ? FORM_STARTER_CODE : STARTER_WEBSITE_CODE;

  const applyLesson = () => {
    const isFormLesson = activeLesson === "form";
    websiteLessonContent.hidden = isFormLesson;
    formLessonContent.hidden = !isFormLesson;
    lessonNav.hidden = isFormLesson;
    websiteCode.dataset.answer = isFormLesson ? "formContent" : "schoolContent";
    websiteCode.setAttribute(
      "aria-label",
      isFormLesson
        ? "Mã HTML của biểu mẫu"
        : "Mã HTML, CSS và JavaScript của website",
    );
    codingTitle.textContent = isFormLesson
      ? "Tự tay tạo biểu mẫu HTML"
      : "Tự tay tạo website";
    codingInstructions.textContent = isFormLesson
      ? "Chỉnh sửa biểu mẫu đăng ký câu lạc bộ bên dưới. Hãy thử thêm trường nhập liệu, đặt nhãn bằng thẻ <label>, chọn kiểu phù hợp cho <input> và dùng required cho thông tin bắt buộc. Bản xem trước tự cập nhật tại chỗ. Mã chỉ được lưu nháp trên thiết bị này, không gửi lên Google Sheet."
      : "Sửa mã mẫu bên dưới. Viết HTML cho nội dung, CSS trong thẻ <style> để trang trí, và JavaScript trong thẻ <script> để thêm tương tác. Bản xem trước tự cập nhật khi em sửa mã; nhấn Chạy thử để cập nhật ngay. Mã chỉ được lưu nháp trên thiết bị này, không gửi lên Google Sheet.";
    previewTitle.textContent = isFormLesson
      ? "KẾT QUẢ BIỂU MẪU"
      : "KẾT QUẢ WEBSITE";
    document.getElementById("hero-title").innerHTML = isFormLesson
      ? "Tạo biểu mẫu<br><span>HTML</span>"
      : "Chuẩn bị xây dựng<br><span>trang web</span>";
    document.getElementById("hero-description").textContent = isFormLesson
      ? "Tìm hiểu các thành phần của biểu mẫu HTML và tự tạo mẫu đăng ký câu lạc bộ."
      : "Khám phá cách một website được hình thành — từ nhu cầu người dùng đến bố cục và màu sắc.";
    document.getElementById("hero-duration").textContent = isFormLesson
      ? "25 phút"
      : "45 phút";
    document.title = isFormLesson
      ? "Tạo biểu mẫu HTML · Tin học 12"
      : "Bài 23 · Chuẩn bị xây dựng trang web";
    document.getElementById("lesson-label-text").textContent = isFormLesson
      ? "HTML · 25 PHÚT"
      : "BÀI 23 · 45 PHÚT";
    document.getElementById("active-lesson-name").textContent = isFormLesson
      ? "BÀI HỌC: TẠO BIỂU MẪU HTML"
      : "BÀI HỌC: CHUẨN BỊ XÂY DỰNG TRANG WEB";
  };

  const refreshCodeEditor = () => {
    const lineCount = Math.max(1, websiteCode.value.split("\n").length);
    lineNumbers.textContent = Array.from(
      { length: lineCount },
      (_, index) => index + 1,
    ).join("\n");
    const escapedCode = websiteCode.value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    codeHighlight.innerHTML =
      escapedCode.replace(codeTokenPattern, (token) => {
        let tokenClass = "code-token-number";
        if (token.startsWith("&lt;!--")) tokenClass = "code-token-comment";
        else if (token.startsWith("&lt;") || token === "&gt;")
          tokenClass = "code-token-tag";
        else if (token.startsWith("&quot;") || token.startsWith("'"))
          tokenClass = "code-token-string";
        else if (
          /^(?:const|let|var|function|return|if|else|new|document|true|false)$/i.test(
            token,
          )
        ) {
          tokenClass = "code-token-keyword";
        }
        return `<span class="${tokenClass}">${token}</span>`;
      }) || " ";
    codeCharacterCount.textContent = `${websiteCode.value.length.toLocaleString("vi-VN")} / 5.000 ký tự`;
    clearTimeout(previewTimer);
    codeEditorStatus.textContent = "Đang cập nhật bản xem trước...";
    previewTimer = setTimeout(() => {
      websitePreview.srcdoc = websiteCode.value;
      codeEditorStatus.textContent = "Bản xem trước đã cập nhật trực tiếp.";
    }, 150);
  };

  const runCode = () => {
    clearTimeout(previewTimer);
    websitePreview.srcdoc = websiteCode.value;
    codeEditorStatus.textContent = "Đã chạy mã và cập nhật bản xem trước.";
  };

  const copyCode = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(websiteCode.value);
        copied = true;
      }
    } catch {
      // Fallback below supports browsers that block clipboard access on local files.
    }

    if (!copied) {
      const selectionStart = websiteCode.selectionStart;
      const selectionEnd = websiteCode.selectionEnd;
      try {
        websiteCode.focus();
        websiteCode.select();
        copied = document.execCommand("copy");
        websiteCode.setSelectionRange(selectionStart, selectionEnd);
      } catch {
        copied = false;
      }
    }

    copyCodeButton.textContent = copied
      ? "✓ Đã sao chép"
      : "Không sao chép được";
    if (copied) {
      window.setTimeout(() => {
        copyCodeButton.textContent = "⧉ Sao chép";
      }, 1800);
    }
  };

  const resetCodeEditor = () => {
    websiteCode.dataset.answer =
      activeLesson === "form" ? "formContent" : "schoolContent";
    websiteCode.value = starterCode();
    websiteCode.wrap = isTouchLayout() ? "soft" : "off";
    refreshCodeEditor();
    runCode();
  };

  const updateStudentView = (studentName, className) => {
    document.getElementById("student-greeting").textContent =
      `${studentName} · ${className}`;
    document.getElementById("student-initials").textContent = studentName
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((part) => part[0])
      .join("")
      .toLocaleUpperCase("vi");
    refreshProgress();
    attendanceCard.hidden = true;
    lessonHero.hidden = false;
    lesson.hidden = false;
    requestAnimationFrame(() => {
      revealTargets.forEach((target) => {
        if (!lesson.contains(target)) return;
        revealObserver?.unobserve(target);
        revealObserver?.observe(target);
      });
    });
    document.getElementById("change-student").hidden = false;
  };

  const describeField = (field) => {
    const label = field.closest("label");
    return (
      label?.querySelector("strong")?.textContent.trim() ||
      label?.querySelector(":scope > span")?.textContent.trim() ||
      "mục chưa hoàn thành"
    );
  };

  const incompleteAnswers = () => {
    return getActiveAnswerFields().filter((field) => !field.value.trim());
  };

  applyLesson();
  resetCodeEditor();
  resetQuiz();

  restoreProgress();

  if (!isConfigured) {
    form.querySelector('button[type="submit"]').disabled = true;
    setStatus(
      "Website chưa kết nối với bảng tính. Giáo viên cần hoàn tất cấu hình trước khi chia sẻ liên kết.",
    );
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!isConfigured) return;

    const submitButton = form.querySelector('button[type="submit"]');
    const name = nameInput.value.trim().replace(/\s+/g, " ");
    const className = classInput.value
      .trim()
      .replace(/\s+/g, " ")
      .toLocaleUpperCase("vi");
    if (!name || !className) {
      setStatus("Vui lòng nhập đầy đủ họ tên và lớp.");
      return;
    }

    submitButton.disabled = true;
    const selectedLesson = lessonChoice.value;
    lessonChoice.disabled = true;
    setStatus("Đang ghi nhận điểm danh...");
    try {
      const checkinCredentials = getCheckinCredentials(
        name,
        className,
        selectedLesson,
      );
      const response = await sendRequest({
        action: "checkin",
        name,
        className,
        lessonChoice: selectedLesson,
        ...checkinCredentials,
      });
      activeLesson = selectedLesson;
      applyLesson();
      resetCodeEditor();
      activeSession = { id: response.sessionId, token: response.sessionToken };
      studentInfo = { name, className };
      isSubmitted = false;
      lessonStartedAt = Date.now();
      resetQuiz();
      persistProgress();
      setStatus(`Đã điểm danh cho ${name} · ${className}.`, false);
      updateStudentView(name, className);
    } catch (error) {
      setStatus(error.message);
      submitButton.disabled = false;
      lessonChoice.disabled = false;
    }
  });

  answerFields.forEach((field) => {
    if (field !== websiteCode) field.required = true;
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      field.classList.remove("answer-missing");
      refreshProgress();
      saveLabel.textContent = "Câu trả lời sẽ được gửi khi em nộp bài";
      saveIndicator.style.background = "#e6a14e";
      if (field === websiteCode) refreshCodeEditor();
      persistProgress();
    });
    field.addEventListener("change", () => {
      field.removeAttribute("aria-invalid");
      field.classList.remove("answer-missing");
      refreshProgress();
    });
  });

  lessonChoice.addEventListener("change", () => {
    activeLesson = lessonChoice.value;
    applyLesson();
    resetCodeEditor();
  });

  websiteCode.addEventListener("scroll", () => {
    lineNumbers.scrollTop = websiteCode.scrollTop;
    lineNumbers.scrollLeft = websiteCode.scrollLeft;
    codeHighlight.scrollTop = websiteCode.scrollTop;
    codeHighlight.scrollLeft = websiteCode.scrollLeft;
  });
  runCodeButton.addEventListener("click", runCode);
  copyCodeButton.addEventListener("click", copyCode);
  document.getElementById("quiz-previous").addEventListener("click", () => {
    if (quizQuestionIndex === 0) return;
    quizQuestionIndex -= 1;
    renderQuizQuestion();
    updateQuizUI();
  });
  document.getElementById("quiz-next").addEventListener("click", () => {
    if (quizQuestionIndex >= FORM_QUIZ_QUESTIONS.length - 1) return;
    quizQuestionIndex += 1;
    renderQuizQuestion();
    updateQuizUI();
  });
  document.getElementById("quiz-submit").addEventListener("click", () => {
    if (quizSubmitted) return;
    if (quizAnswers.some((answer) => !answer)) {
      document.getElementById("quiz-status").textContent =
        `Hãy trả lời đủ ${FORM_QUIZ_QUESTIONS.length} câu trước khi nộp bài kiểm tra.`;
      return;
    }
    quizSubmitted = true;
    renderQuizQuestion();
    setQuizDisabled(true);
    renderQuizResult();
    updateQuizUI();
    refreshProgress();
    persistProgress();
  });
  window
    .matchMedia("(max-width: 760px), (pointer: coarse)")
    .addEventListener("change", () => {
      websiteCode.wrap = isTouchLayout() ? "soft" : "off";
    });
  websiteCode.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || event.shiftKey) return;
    event.preventDefault();
    websiteCode.setRangeText(
      "  ",
      websiteCode.selectionStart,
      websiteCode.selectionEnd,
      "end",
    );
    websiteCode.dispatchEvent(new Event("input", { bubbles: true }));
  });

  finishButton.addEventListener("click", async () => {
    if (!activeSession || finishButton.disabled) return;

    const missing = incompleteAnswers();
    if (missing.length) {
      missing.forEach((field) => {
        field.setAttribute("aria-invalid", "true");
        field.classList.add("answer-missing");
      });
      alert(
        `Em còn ${missing.length} mục chưa có nội dung. Vui lòng hoàn thành toàn bộ bài học trước khi nộp bài.`,
      );
      missing[0].scrollIntoView({ behavior: "smooth", block: "center" });
      missing[0].focus({ preventScroll: true });
      setStatus(
        `Còn ${missing.length} mục chưa hoàn thành. Hãy hoàn thành câu trả lời và chỉnh sửa mã mẫu trước khi nộp bài.`,
      );
      return;
    }
    if (activeLesson === "form" && !quizSubmitted) {
      document.getElementById("form-quiz").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setStatus(
        `Hãy trả lời đủ ${FORM_QUIZ_QUESTIONS.length} câu và nộp bài kiểm tra trước khi nộp bài học.`,
      );
      document.getElementById("quiz-submit").focus({ preventScroll: true });
      return;
    }

    const answers = Object.fromEntries(
      answerFields.map((field) => [field.dataset.answer, field.value.trim()]),
    );
    delete answers[websiteCode.dataset.answer];
    answers.lessonChoice = activeLesson;
    if (activeLesson === "form") {
      answers.formQuizAnswers = JSON.stringify(quizAnswers);
      answers.completionTimeSeconds = String(
        Math.max(1, Math.floor((Date.now() - lessonStartedAt) / 1000)),
      );
    }
    finishButton.disabled = true;
    finishButton.innerHTML =
      'Đang gửi bài... <span aria-hidden="true">◷</span>';
    setStatus("Đang gửi bài làm vào bảng tính của giáo viên...");
    saveLabel.textContent = "Đang gửi bài...";
    saveIndicator.style.background = "#e6a14e";
    try {
      await sendRequest({
        action: "submit",
        sessionId: activeSession.id,
        sessionToken: activeSession.token,
        answers,
      });
      isSubmitted = true;
      activeSession = null;
      const progressSaved = persistProgress();
      if (!progressSaved) clearPersistedProgress();
      answerFields.forEach((field) => {
        field.disabled = true;
      });
      setQuizDisabled(true);
      document.getElementById("progress-value").textContent = "100%";
      document.getElementById("progress-bar").style.width = "100%";
      saveLabel.textContent = progressSaved
        ? "Bài làm đã được lưu trong bảng tính của giáo viên"
        : "Đã nộp bài; trình duyệt không lưu được trạng thái nộp";
      saveIndicator.style.background = "#51be8d";
      finishButton.innerHTML = 'Đã nộp bài <span aria-hidden="true">✓</span>';
      setStatus("Đã nộp bài thành công. Cảm ơn em!", false);
    } catch (error) {
      finishButton.disabled = false;
      finishButton.innerHTML = 'Thử gửi lại <span aria-hidden="true">↻</span>';
      saveLabel.textContent = "Chưa nhận được xác nhận lưu bài";
      saveIndicator.style.background = "#d65a5a";
      setStatus(error.message);
    }
  });

  document.getElementById("change-student").addEventListener("click", () => {
    activeSession = null;
    studentInfo = null;
    isSubmitted = false;
    lessonStartedAt = null;
    resetQuiz();
    const cleared = clearPersistedProgress();
    lesson.hidden = true;
    lessonHero.hidden = true;
    attendanceCard.hidden = false;
    lessonChoice.disabled = false;
    form.reset();
    activeLesson = lessonChoice.value;
    applyLesson();
    answerFields.forEach((field) => {
      field.value = "";
      field.disabled = false;
      field.removeAttribute("aria-invalid");
      field.classList.remove("answer-missing");
    });
    resetCodeEditor();
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = !isConfigured;
    finishButton.disabled = false;
    finishButton.innerHTML = 'Nộp bài <span aria-hidden="true">✓</span>';
    saveLabel.textContent = "Bài làm chỉ được gửi sau khi em nộp bài";
    saveIndicator.style.background = "#51be8d";
    refreshProgress();
    setStatus(
      cleared
        ? ""
        : "Không thể xóa bản nháp khỏi thiết bị. Vui lòng đóng tab sau khi đổi học sinh.",
      !cleared,
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
