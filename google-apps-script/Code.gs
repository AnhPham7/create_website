const WEBSITE_ANSWER_FIELDS = [
  ["lessonChoice", "Bài học lựa chọn"],
  ["warmupSites", "Website em thường truy cập"],
  ["warmupFactors", "Yếu tố của website hấp dẫn"],
  ["shopeePurpose", "Mục đích của Shopee"],
  ["shopeeAudience", "Đối tượng người dùng Shopee"],
  ["shopeeNeeds", "Nhu cầu khi truy cập Shopee"],
  ["shopeeEvaluation", "Đánh giá Shopee"],
  ["vnHeader", "VNExpress - Header"],
  ["vnLeft", "VNExpress - Cột trái"],
  ["vnMain", "VNExpress - Nội dung chính"],
  ["vnRight", "VNExpress - Cột phải"],
  ["vnFooter", "VNExpress - Footer"],
  ["vnDiagram", "VNExpress - Sơ đồ bố cục"],
  ["shopHeader", "Shopee - Header"],
  ["shopBody", "Shopee - Khối nội dung"],
  ["shopFooter", "Shopee - Footer"],
  ["shopDiagram", "Shopee - Sơ đồ bố cục"],
  ["designWebsite", "Trang web lựa chọn"],
  ["designFont", "Thiết kế - Phông chữ"],
  ["designColor", "Thiết kế - Màu chủ đạo"],
  ["designType", "Thiết kế - Kiểu chữ"],
  ["designImages", "Thiết kế - Hình ảnh"],
  ["schoolName", "Website trường - Tên"],
  ["schoolSlogan", "Website trường - Slogan"],
  ["schoolMainContent", "Website trường - Nội dung chính"],
  ["schoolContent", "Website trường - Nội dung"],
  ["schoolHeader", "Website trường - Header"],
  ["schoolBody", "Website trường - Body"],
  ["schoolFooter", "Website trường - Footer"],
  ["formPurpose", "Biểu mẫu - Mục đích"],
  ["formFields", "Biểu mẫu - Trường thông tin"],
  ["formValidation", "Biểu mẫu - Kiểm tra dữ liệu"],
  ["formContent", "Biểu mẫu - Mã HTML"],
];
const LESSONS = {
  website: {
    sheetName: "DiemDanh_Bai23",
    answerFields: WEBSITE_ANSWER_FIELDS,
    requiredAnswerFields: [
      "lessonChoice",
      "warmupSites",
      "warmupFactors",
      "shopeePurpose",
      "shopeeAudience",
      "shopeeNeeds",
      "shopeeEvaluation",
      "vnHeader",
      "vnLeft",
      "vnMain",
      "vnRight",
      "vnFooter",
      "vnDiagram",
      "shopHeader",
      "shopBody",
      "shopFooter",
      "shopDiagram",
      "designWebsite",
      "designFont",
      "designColor",
      "designType",
      "designImages",
      "schoolName",
      "schoolSlogan",
      "schoolMainContent",
      "schoolHeader",
      "schoolBody",
      "schoolFooter",
    ],
  },
  form: {
    sheetName: "DiemDanh_TaoBieuMau",
    answerFields: [
      ["lessonChoice", "Bài học lựa chọn"],
      ["formPurpose", "Biểu mẫu - Mục đích"],
      ["formFields", "Biểu mẫu - Trường thông tin"],
      ["formValidation", "Biểu mẫu - Kiểm tra dữ liệu"],
      ...Array.from({ length: 8 }, (_, index) => {
        const number = index + 1;
        return [
          `formDiscovery${number}`,
          `Khám phá - Câu ${String(number).padStart(2, "0")}`,
        ];
      }),
      ...Array.from({ length: 5 }, (_, index) => {
        const number = index + 1;
        return [
          `formPractice${number}`,
          `Luyện tập - Câu ${String(number).padStart(2, "0")}`,
        ];
      }),
      ["formQuizAnswers", "Kiểm tra - Đáp án đã chọn"],
      ["formQuizCorrect", "Kiểm tra - Số câu đúng"],
      ["formQuizIncorrect", "Kiểm tra - Số câu sai"],
      ["formQuizScore", "Kiểm tra - Điểm thang 10"],
      ["completionTimeSeconds", "Thời gian hoàn thành (giây)"],
      ["formContent", "Biểu mẫu - Mã HTML (không lưu)"],
    ],
    requiredAnswerFields: [
      "lessonChoice",
      "formPurpose",
      "formFields",
      "formValidation",
      "formDiscovery1",
      "formDiscovery2",
      "formDiscovery5",
      "formDiscovery7",
      "formPractice1",
      "formPractice2",
      "formPractice3",
      "formPractice5",
      "formQuizAnswers",
      "completionTimeSeconds",
    ],
  },
};
const FORM_QUIZ_ANSWERS = ["B", "B", "A", "B", "C"];
const OPTIONAL_ANSWER_FIELDS = new Set([
  "reviewLayout",
  "reviewColor",
  "reviewExperience",
]);
const NON_PERSISTED_ANSWER_FIELDS = new Set(["schoolContent", "formContent"]);
const BASE_HEADERS = [
  "Thời gian điểm danh",
  "Họ và tên",
  "Lớp",
  "Trạng thái bài",
  "Thời gian nộp bài",
];
const SESSION_ID_HEADER = "Mã phiên (nội bộ)";
const TOKEN_HASH_HEADER = "Mã xác thực (nội bộ)";
const CHECKIN_ID_HEADER = "Mã chống điểm danh trùng (nội bộ)";

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Điểm danh bài học")
    .addItem("Khởi tạo bảng điểm danh", "setupAttendance")
    .addToUi();
}

function setupAttendance() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error("Hãy mở Apps Script từ bảng tính dùng để lưu điểm danh.");
  }
  PropertiesService.getScriptProperties().setProperty(
    "ATTENDANCE_SPREADSHEET_ID",
    spreadsheet.getId(),
  );
  const sheetNames = Object.keys(LESSONS).map((lessonChoice) =>
    getOrCreateSheet_(spreadsheet, lessonChoice).getName(),
  );
  SpreadsheetApp.getUi().alert(
    `Đã sẵn sàng lưu dữ liệu trong các trang tính: ${sheetNames.join(", ")}.`,
  );
}

function getLessonConfig_(lessonChoice) {
  if (!Object.prototype.hasOwnProperty.call(LESSONS, lessonChoice)) {
    throw userError_("Vui lòng chọn một bài học hợp lệ.");
  }
  return LESSONS[lessonChoice];
}

function doGet() {
  return ContentService.createTextOutput(
    "Đây là dịch vụ lưu bài học. Hãy mở đường dẫn website do giáo viên chia sẻ.",
  );
}

function doPost(event) {
  const requestId = String(event?.parameter?.requestId || "").slice(0, 100);
  let response;
  try {
    const rawPayload = event?.parameter?.payload;
    if (!rawPayload || rawPayload.length > 200000) {
      throw userError_(
        "Dữ liệu gửi lên không hợp lệ. Vui lòng tải lại trang và thử lại.",
      );
    }

    const payload = JSON.parse(rawPayload);
    if (payload.action === "checkin") {
      response = registerStudent_(payload);
    } else if (payload.action === "submit") {
      response = saveStudentAnswers_(payload);
    } else {
      throw userError_(
        "Yêu cầu không hợp lệ. Vui lòng tải lại trang và thử lại.",
      );
    }
    response.ok = true;
  } catch (error) {
    console.error(error && error.stack ? error.stack : String(error));
    response = {
      ok: false,
      message:
        error && error.isUserError
          ? error.message
          : "Không thể ghi dữ liệu vào bảng tính. Vui lòng thử lại hoặc báo giáo viên.",
    };
  }
  response.source = "ha-thanh-bai23";
  response.requestId = requestId;
  return createResponsePage_(response);
}

function registerStudent_(payload) {
  const lessonChoice = String(payload.lessonChoice || "");
  const lesson = getLessonConfig_(lessonChoice);
  const name = normalizeIdentity_(payload.name, 80, "họ và tên");
  const className = normalizeIdentity_(
    payload.className,
    20,
    "lớp",
  ).toLocaleUpperCase("vi");
  const checkinId = String(payload.checkinId || Utilities.getUuid());
  const sessionToken = String(payload.sessionToken || Utilities.getUuid());
  if (
    !/^[\da-f-]{36}$/i.test(checkinId) ||
    !/^[\da-f-]{36}$/i.test(sessionToken)
  ) {
    throw userError_("Mã điểm danh không hợp lệ. Vui lòng tải lại trang.");
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = getAttendanceSheet_(lessonChoice);
    const duplicate = findCheckinMatch_(sheet, lesson, checkinId);
    if (duplicate) {
      const row = duplicate.getRow();
      const sessionColumn = BASE_HEADERS.length + lesson.answerFields.length + 1;
      const tokenColumn = BASE_HEADERS.length + lesson.answerFields.length + 2;
      const recordedName = sheet.getRange(row, 2).getDisplayValue();
      const recordedClass = sheet.getRange(row, 3).getDisplayValue();
      if (
        recordedName !== safeSheetText_(name) ||
        recordedClass !== safeSheetText_(className)
      ) {
        throw userError_("Mã điểm danh đã được sử dụng cho một phiên khác.");
      }
      if (
        sheet.getRange(row, tokenColumn).getDisplayValue() !==
        hashToken_(sessionToken)
      ) {
        throw userError_(
          "Em đã điểm danh trong buổi hôm nay. Hãy tiếp tục bài học trong tab đã bắt đầu để tránh tạo lượt trùng.",
        );
      }
      return {
        sessionId: sheet.getRange(row, sessionColumn).getDisplayValue(),
        sessionToken,
      };
    }

    const sessionId = Utilities.getUuid();
    const values = [
      new Date(),
      safeSheetText_(name),
      safeSheetText_(className),
      "Đang học",
      "",
      ...lesson.answerFields.map(([key]) =>
        key === "lessonChoice" ? lessonChoice : "",
      ),
      sessionId,
      hashToken_(sessionToken),
      checkinId,
    ];
    sheet
      .getRange(sheet.getLastRow() + 1, 1, 1, values.length)
      .setValues([values]);
    return { sessionId, sessionToken };
  } finally {
    lock.releaseLock();
  }
}

function saveStudentAnswers_(payload) {
  const sessionId = String(payload.sessionId || "");
  const sessionToken = String(payload.sessionToken || "");
  if (
    !/^[\da-f-]{36}$/i.test(sessionId) ||
    !/^[\da-f-]{36}$/i.test(sessionToken)
  ) {
    throw userError_("Phiên làm bài không hợp lệ. Vui lòng điểm danh lại.");
  }
  if (
    !payload.answers ||
    typeof payload.answers !== "object" ||
    Array.isArray(payload.answers)
  ) {
    throw userError_(
      "Không nhận được câu trả lời. Vui lòng kiểm tra bài làm và thử lại.",
    );
  }

  const lessonChoice = String(payload.answers.lessonChoice || "");
  const lesson = getLessonConfig_(lessonChoice);
  const computedAnswers =
    lessonChoice === "form" ? calculateFormQuizResults_(payload.answers) : {};

  const answers = lesson.answerFields.map(([key]) => {
    const answer =
      NON_PERSISTED_ANSWER_FIELDS.has(key)
        ? ""
        : Object.prototype.hasOwnProperty.call(computedAnswers, key)
        ? computedAnswers[key]
        : typeof payload.answers[key] === "string"
        ? payload.answers[key].trim()
        : "";
    if (
      !answer &&
      lesson.requiredAnswerFields.includes(key) &&
      !OPTIONAL_ANSWER_FIELDS.has(key)
    ) {
      throw userError_(
        "Bài làm còn nội dung chưa hoàn thành. Vui lòng điền tất cả câu trả lời rồi nộp lại.",
      );
    }
    if (answer.length > 5000) {
      throw userError_("Một câu trả lời vượt quá giới hạn 5.000 ký tự.");
    }
    return safeSheetText_(answer);
  });

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    let storageLesson = lesson;
    let sheet = getAttendanceSheet_(lessonChoice);
    let match = findSessionMatch_(sheet, storageLesson, sessionId);
    let isLegacySession = false;
    if (!match && lessonChoice === "form") {
      const legacyLesson = LESSONS.website;
      const legacySheet = getAttendanceSheet_("website");
      const legacyMatch = findSessionMatch_(
        legacySheet,
        legacyLesson,
        sessionId,
      );
      if (legacyMatch) {
        const lessonChoiceColumn =
          BASE_HEADERS.length +
          legacyLesson.answerFields.findIndex(([key]) => key === "lessonChoice") +
          1;
        const recordedLesson = legacySheet
          .getRange(legacyMatch.getRow(), lessonChoiceColumn)
          .getDisplayValue();
        if (!recordedLesson || recordedLesson === lessonChoice) {
          storageLesson = legacyLesson;
          sheet = legacySheet;
          match = legacyMatch;
          isLegacySession = true;
        }
      }
    }
    const row = match ? match.getRow() : 0;
    const lessonChoiceColumn =
      BASE_HEADERS.length +
      storageLesson.answerFields.findIndex(([key]) => key === "lessonChoice") +
      1;
    const tokenColumn =
      BASE_HEADERS.length + storageLesson.answerFields.length + 2;
    const recordedLesson = match
      ? sheet.getRange(row, lessonChoiceColumn).getDisplayValue()
      : "";
    if (
      !match ||
      (recordedLesson !== lessonChoice &&
        !(isLegacySession && !recordedLesson)) ||
      sheet.getRange(match.getRow(), tokenColumn).getDisplayValue() !==
        hashToken_(sessionToken)
    ) {
      throw userError_(
        "Không xác thực được lượt điểm danh. Vui lòng điểm danh lại.",
      );
    }

    if (sheet.getRange(row, 4).getValue() === "Đã nộp") {
      return { alreadySubmitted: true };
    }

    const updatedRow = sheet
      .getRange(
        row,
        1,
        1,
        BASE_HEADERS.length + storageLesson.answerFields.length + 2,
      )
      .getValues()[0];
    updatedRow[3] = "Đã nộp";
    updatedRow[4] = new Date();
    const answersByKey = new Map(
      lesson.answerFields.map(([key], index) => [key, answers[index]]),
    );
    storageLesson.answerFields.forEach(([key], index) => {
      updatedRow[BASE_HEADERS.length + index] = answersByKey.get(key) || "";
    });
    sheet.getRange(row, 1, 1, updatedRow.length).setValues([updatedRow]);
    return { submitted: true };
  } finally {
    lock.releaseLock();
  }
}

function calculateFormQuizResults_(answers) {
  let selectedAnswers;
  try {
    selectedAnswers = JSON.parse(String(answers.formQuizAnswers || ""));
  } catch (error) {
    throw userError_("Đáp án bài kiểm tra không hợp lệ. Vui lòng làm lại.");
  }
  if (
    !Array.isArray(selectedAnswers) ||
    selectedAnswers.length !== FORM_QUIZ_ANSWERS.length ||
    selectedAnswers.some((answer) => !["A", "B", "C", "D"].includes(answer))
  ) {
    throw userError_(
      `Vui lòng trả lời đủ ${FORM_QUIZ_ANSWERS.length} câu kiểm tra trước khi nộp bài.`,
    );
  }

  const correct = selectedAnswers.filter(
    (answer, index) => answer === FORM_QUIZ_ANSWERS[index],
  ).length;
  const score = Math.round(
    (correct / FORM_QUIZ_ANSWERS.length) * 10,
  );
  const completionTimeSeconds = Number(answers.completionTimeSeconds);
  if (
    !Number.isSafeInteger(completionTimeSeconds) ||
    completionTimeSeconds < 1 ||
    completionTimeSeconds > 604800
  ) {
    throw userError_("Thời gian hoàn thành bài học không hợp lệ.");
  }
  return {
    formQuizAnswers: JSON.stringify(selectedAnswers),
    formQuizCorrect: String(correct),
    formQuizIncorrect: String(FORM_QUIZ_ANSWERS.length - correct),
    formQuizScore: String(score),
  };
}

function getAttendanceSheet_(lessonChoice) {
  getLessonConfig_(lessonChoice);
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty(
    "ATTENDANCE_SPREADSHEET_ID",
  );
  if (!spreadsheetId) {
    throw userError_(
      "Bảng điểm danh chưa được thiết lập. Giáo viên cần khởi tạo bảng tính trước khi chia sẻ website.",
    );
  }
  return getOrCreateSheet_(
    SpreadsheetApp.openById(spreadsheetId),
    lessonChoice,
  );
}

function findSessionMatch_(sheet, lesson, sessionId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;
  const sessionColumn = BASE_HEADERS.length + lesson.answerFields.length + 1;
  return sheet
    .getRange(2, sessionColumn, lastRow - 1, 1)
    .createTextFinder(sessionId)
    .matchEntireCell(true)
    .findNext();
}

function findCheckinMatch_(sheet, lesson, checkinId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;
  const checkinColumn = BASE_HEADERS.length + lesson.answerFields.length + 3;
  return sheet
    .getRange(2, checkinColumn, lastRow - 1, 1)
    .createTextFinder(checkinId)
    .matchEntireCell(true)
    .findNext();
}

function getOrCreateSheet_(spreadsheet, lessonChoice) {
  const lesson = getLessonConfig_(lessonChoice);
  const sheet =
    spreadsheet.getSheetByName(lesson.sheetName) ||
    spreadsheet.insertSheet(lesson.sheetName);
  const headers = [
    ...BASE_HEADERS,
    ...lesson.answerFields.map(([, label]) => label),
    SESSION_ID_HEADER,
    TOKEN_HASH_HEADER,
    CHECKIN_ID_HEADER,
  ];
  if (sheet.getMaxColumns() < headers.length) {
    sheet.insertColumnsAfter(
      sheet.getMaxColumns(),
      headers.length - sheet.getMaxColumns(),
    );
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    sheet
      .getRange(1, 1, 1, headers.length)
      .setBackground("#6754e8")
      .setFontColor("#ffffff")
      .setFontWeight("bold")
      .setWrap(true);
    sheet.setRowHeight(1, 42);
  } else {
    const existing = sheet
      .getRange(1, 1, 1, headers.length)
      .getDisplayValues()[0];
    const populatedHeaders = existing.filter(Boolean);
    const existingPositions = populatedHeaders.map((header) =>
      headers.indexOf(header),
    );
    if (
      existingPositions.some((position) => position < 0) ||
      existingPositions.some(
        (position, index) =>
          index > 0 && position <= existingPositions[index - 1],
      )
    ) {
      throw userError_(
        `Trang tính "${lesson.sheetName}" đã tồn tại nhưng tiêu đề không đúng. Hãy đổi tên hoặc sửa tiêu đề rồi khởi tạo lại.`,
      );
    }

    for (let index = 0; index < headers.length; index += 1) {
      if (existing[index] === headers[index]) continue;
      sheet.insertColumnBefore(index + 1);
      sheet.getRange(1, index + 1).setValue(headers[index]);
      existing.splice(index, 0, headers[index]);
    }
  }
  sheet.hideColumns(headers.length - 2, 3);
  return sheet;
}

function normalizeIdentity_(value, limit, fieldName) {
  const normalized =
    typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
  if (!normalized || normalized.length > limit) {
    throw userError_(
      `Vui lòng nhập ${fieldName} hợp lệ (tối đa ${limit} ký tự).`,
    );
  }
  return normalized;
}

function safeSheetText_(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function hashToken_(token) {
  return Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    token,
    Utilities.Charset.UTF_8,
  )
    .map((byte) => `0${(byte & 0xff).toString(16)}`.slice(-2))
    .join("");
}

function userError_(message) {
  const error = new Error(message);
  error.isUserError = true;
  return error;
}

function createResponsePage_(response) {
  const serializedResponse = JSON.stringify(response)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return HtmlService.createHtmlOutput(
    `<!doctype html><html lang="vi"><head><meta charset="utf-8"></head><body><script>window.top.postMessage(${serializedResponse}, "*");</script></body></html>`,
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
