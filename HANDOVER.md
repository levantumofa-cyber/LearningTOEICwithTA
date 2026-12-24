# HANDOVER — Bàn giao trạng thái dự án

- **Dự án:** TOEIC Sprint 14 — App luyện thi TOEIC L&R 14 ngày (React + Vite, chạy 100% trên trình duyệt)
- **Cập nhật lần cuối:** 2026-12-11 11:00 +07
- **Máy nguồn / Môi trường:** Windows PC — PowerShell 5.1 • Node v26.15.0 (dùng Node 22 cho `firebase-tools`) • Vite 6.4.6 • React 19 • TypeScript 5.8 • `@google/genai` ^3.9.0 • `firebase` (Modular Web SDK)
- **Nhánh / Commit Git:** `main` — remote `origin` = https://github.com/levantumofa-cyber/LearningTOEICwithTA
- **Bản web đang chạy:** https://toeic-sprint-14-lvt.web.app (Firebase Hosting + Auth + Cloud Firestore, project `toeic-sprint-14-lvt`, tài khoản `levantu.mofa@gmail.com`)

## 1. Mục tiêu & Trạng thái hiện tại
- **Đang làm:** Đã bổ sung **Cloud Sync (Google Sign-In + Cloud Firestore real-time)** và **GitHub Actions auto-deploy** lên Firebase Hosting.
- **Đã hoàn tất gần đây:**
  - **Giọng đọc tự nhiên phần Nghe:** 368 file MP3 tạo sẵn trong `public/audio/v1/` (giọng Kokoro, chạy `scripts/audio/`, xem README ở đó). `src/utils/recordedAudio.ts` tìm file theo khóa tính từ lời thoại, `src/utils/speech.ts` phát file và tự lùi về giọng máy khi bài chưa có file hoặc không tải được. Bài đã nghe lưu trong Cache Storage (`levtu-audio`), Cài đặt có nút tải trọn bộ. Sửa lời thoại hoặc thêm câu nghe thì chạy lại script. File MP3 không nằm trong precache của service worker vì quá nặng.
  - **PWA:** `vite-plugin-pwa` (cấu hình trong `vite.config.ts`) tạo `sw.js` lưu sẵn app, ngân hàng đề và ảnh Part 1 để học khi mất mạng. Có bản mới thì app hỏi rồi mới tải lại (không hỏi lúc đang làm đề). `src/utils/pwa.ts` + `src/components/InstallApp.tsx`: banner mời cài ở Tổng quan, hướng dẫn cài theo từng loại máy, nút *Cài app lên máy* ở menu. Service worker chỉ chạy ở bản build, không chạy với `npm run dev`. Trong `firebase.json`, thư mục `assets/`, `icons/`, `screenshots/` không rewrite về `index.html`, để file thiếu trả về 404 thay vì bị lưu nhầm vào bộ nhớ offline.
  - **Đề Xu Hướng 2026 #1** (`src/data/trend2026/`): đề Full 200 câu NGUYÊN BẢN, đúng cấu trúc đề thật (Part 1–7 = 6/25/39/30/30/16/54, đánh số 1–200, 120 phút) + bản tách riêng Nghe 45 phút / Đọc 75 phút; 6 tranh Part 1 mới (`scene-x-*`). Đáp án được chia đều A/B/C/D từng Part (`arrangeAnswerKey`); câu chèn vị trí [1]–[4] không bị xáo. Không chép đề ETS hay đề trang khác.
  - **Đề Xu Hướng 2026 #2 và #3** (`x2*`, `x3*` trong `src/data/trend2026/`): thêm 2 đề Full 200 câu nguyên bản cùng khuôn `builders.ts`, mỗi đề có bản Nghe 45' / Đọc 75' và 6 tranh Part 1 mới; nội dung bám các bài review đề thi tháng 11–12/2026 (Part 2 nhiều câu gián tiếp, đảo ngữ Should/Had ở Part 5, chuỗi đơn hàng – khiếu nại ở Part 7...).
  - Tab **Nguồn đề chính thức** trong Phòng thi (`src/data/officialSources.ts`): liên kết ETS, IIG Việt Nam, Tiếng Anh Mỗi Ngày + nút nạp sách ETS bản quyền của người dùng.
  - **Đồng bộ Cloud đa thiết bị:** Đăng nhập Google (Firebase Auth) + đồng bộ real-time hai chiều với Cloud Firestore (`users/{uid}/sync/state` và `users/{uid}/sync/draft`), tự động gộp thông minh tiến độ offline + cloud khi đăng nhập lần đầu, bảo vệ bằng `firestore.rules` (chỉ chủ tài khoản được đọc/ghi). API key AI và file MP3/PDF vẫn giữ cục bộ.
  - **CI/CD GitHub Actions:** Thêm `.github/workflows/firebase-hosting-deploy.yml` tự động build (Node 22) và deploy lên https://toeic-sprint-14-lvt.web.app mỗi khi push lên `main` (cần thêm secret `FIREBASE_SERVICE_ACCOUNT_TOEIC_SPRINT_14_LVT` trong GitHub Repo Settings → Secrets → Actions).
  - +200 câu tĩnh mới (Đề #5–#8) → tổng **439 câu** (415 câu cốt lõi trong 75 nhóm + 24 câu AI cục bộ), **13 bộ đề**, gồm **2 đề Full 200 câu tách biệt 0% trùng** (`mock-200`, `mock-200-b`) và Marathon 100 câu #2 (`mock-full-2`).
  - +12 tranh SVG Part 1 mới (tổng 24 tranh).
  - Tính năng **Nạp Audio MP3 + Đề ETS**: phiếu đáp án (dán `1A 2B...` hoặc chuỗi `ABCD...`, tối đa 200 câu, tự chia Part 1–7) hoặc file JSON đầy đủ (có nút tải JSON mẫu); MP3/PDF lưu offline trong **IndexedDB**; thanh phát MP3 cố định không reset khi đổi câu (tốc độ, −5s/+10s, nhảy tới mốc giây, khóa tua ở chế độ thi nghiêm ngặt); PDF hiển thị chia đôi màn hình.
  - **Tự động lưu nháp & làm tiếp** bài thi dở (câu hiện tại, đáp án, cờ, phương án gạch, thời gian còn lại); hộp thoại Thoát có *Lưu nháp & Thoát* / *Hủy bỏ bài làm*; banner *Làm tiếp ngay* ở Tổng quan và Phòng thi.
  - **Pacing Coach** (giây/câu theo chuẩn từng Part) và **gạch loại trừ đáp án** (nút gạch hoặc chuột phải).
  - Tách chunk build (core còn ~255 kB), thêm PWA manifest, file chạy 1-click `Start-TOEIC-App.bat`.
  - Deploy `dist/` lên Firebase Hosting; khởi tạo Git + `.gitignore`.
- **Chưa hoàn tất / Đang dở:**
  - Không có. Code đã nằm trên GitHub (repo `LearningTOEICwithTA`).

## 2. Các file đã tạo hoặc chỉnh sửa gần đây
- `src/data/test5Listening.ts`, `test5Reading.ts` … `test8Listening.ts`, `test8Reading.ts`: 8 file dữ liệu Đề #5–#8 (mỗi đề 26 Nghe + 24 Đọc, có Part 3/4 bảng biểu, Part 7 đoạn kép).
- `src/data/mockTests.ts`: gộp Đề #5–#8, thêm `mock-5`…`mock-8`, `mock-full-2`, `mock-200-b`.
- `src/data/part1Scenes.tsx`: +12 scene SVG (`scene-architect-studio`, `scene-factory-line`, `scene-expo-booth`, `scene-pharmacy-counter`, `scene-hotel-checkin`, `scene-hospital-lab`, `scene-cargo-port`, `scene-solar-roof`, `scene-bridge-walkway`, `scene-podcast-studio`, `scene-courtroom-meeting`, `scene-summit-stage`).
- `src/types/toeic.ts`: thêm `QuestionTestId` (test-5…8, `imported-ets`), `audioStartSec/audioEndSec`, `ImportedExam`, `SessionDraft`, `AppState.importedExams`.
- `src/utils/etsImporter.ts` (mới): parse phiếu đáp án, dựng đề ETS, parse JSON, file JSON mẫu.
- `src/utils/mediaStore.ts` (mới): lưu/đọc/xóa MP3 & PDF trong IndexedDB.
- `src/utils/storage.ts`: `importedExams`, `saveSessionDraft` / `loadSessionDraft` / `clearSessionDraft` (key `toeic_sprint_14_draft_v1`).
- `src/components/Mp3AudioPlayer.tsx` (mới), `src/components/EtsImportDialog.tsx` (mới).
- `src/components/TestRunnerView.tsx`: MP3 + PDF split, auto-save nháp, Pacing Coach, gạch loại trừ, hộp thoại thoát 3 lựa chọn.
- `src/components/ExamLobbyView.tsx`: nút Nạp ETS, tab *Đề ETS & MP3 của tôi*, banner làm tiếp.
- `src/components/DashboardView.tsx`: banner làm tiếp bài dở.
- `src/App.tsx`: xử lý đề ETS (lưu/xóa/đổi MP3), resume/discard nháp.
- `src/styles/components.css`: style `.eliminated`, `.eliminate-btn`, `.resume-banner`.
- `vite.config.ts`: `manualChunks` tách vendor và ngân hàng đề.
- `index.html`, `public/manifest.webmanifest`: PWA manifest + theme-color.
- `Start-TOEIC-App.bat`: build nếu thiếu `dist/` rồi chạy `vite preview` cổng 4173 và mở trình duyệt.
- `firebase.json`, `.firebaserc`: Hosting trỏ `dist/`, SPA rewrite, project mặc định `toeic-sprint-14-lvt`.
- `.github/workflows/firebase-hosting-deploy.yml`: tự động `npm ci` → `npm run build` → deploy lên Firebase Hosting mỗi khi push lên `main` (cần secret `FIREBASE_SERVICE_ACCOUNT_TOEIC_SPRINT_14_LVT` trên GitHub).
- `.gitignore`: bỏ `node_modules/`, `dist/`, `.firebase/`, `.env*`, log.

## 3. Cấu hình môi trường & Tài nguyên cần lưu ý
- **Biến môi trường bắt buộc:** Không có. App chạy không cần API key.
  - Gemini / OpenAI-compatible API key (tùy chọn, BYOK) được nhập trong **Cài đặt** của app, lưu ở `localStorage` trình duyệt, **không** nằm trong code hay `.env`; file sao lưu JSON tự xóa key.
- **Phụ thuộc / Dịch vụ ngoài:**
  - npm: `react`, `react-dom`, `lucide-react`, `@google/genai` (^3.9.0); dev: `vite`, `@vitejs/plugin-react`, `typescript`.
  - Firebase Hosting qua `npx -y firebase-tools@latest` (không cài global). Project `toeic-sprint-14-lvt`.
  - Model Gemini mặc định: `gemini-4-neon` (thêm `gemini-4-hydrogen`, `gemini-3.5-flash-lite`). Chỉ dùng `@google/genai` với `interactions.create()`, không dùng `@google/generative-ai` hay model 1.5/2.0/2.5.
- **Lưu ý riêng của dự án:**
  - Windows PowerShell 5.1: luôn dùng `npm.cmd` / `npx.cmd` (policy chặn `npm.ps1`), nối lệnh bằng `;` thay vì `&&`.
  - Giao diện, giải thích, mẹo bẫy bằng **tiếng Việt**; nội dung đề bằng **tiếng Anh** chuẩn ETS. Part 2 luôn 3 phương án, các Part khác 4 phương án.
  - Dữ liệu học (điểm, Sổ lỗi sai, SRS, nháp bài thi) nằm trong `localStorage`; MP3/PDF ETS nằm trong IndexedDB — **không đi theo Git**. Chuyển máy: *Cài đặt → Xuất file sao lưu* → *Nhập file sao lưu*; MP3/PDF phải nạp lại.
  - Script kiểm tra dữ liệu `verify-content.mjs` hiện nằm ngoài repo (thư mục scratch của Agent); nếu cần, yêu cầu Agent tạo lại để kiểm 439 câu / 0 trùng giữa 2 đề Full.

## 4. Việc cần làm ngay trên máy đích
1. **Trên máy mới — lấy code:** `git clone https://github.com/levantumofa-cyber/LearningTOEICwithTA.git ; cd LearningTOEICwithTA`
2. **Cài & chạy:** cài **Node.js 22 LTS** (tránh Node 26 vì `firebase-tools` cảnh báo engine), Git, Antigravity; rồi chạy `npm.cmd install ; npm.cmd run build ; npm.cmd run dev` → mở http://localhost:5173. Nhập file sao lưu tiến độ trong **Cài đặt** nếu cần.
3. **Giao việc cho Agent & tự động deploy:** mở thư mục làm workspace trong Antigravity, yêu cầu Agent *"Đọc HANDOVER.md rồi tiếp tục …"*. Khi sửa xong chỉ cần `git add . ; git commit -m "..." ; git push` — GitHub Actions sẽ tự build và cập nhật thẳng lên https://toeic-sprint-14-lvt.web.app (không cần chạy `firebase deploy` tay nữa).

## 5. Vấn đề tồn đọng & Lỗi đã gặp
- `npm.ps1 cannot be loaded` (PSSecurityException): dùng `npm.cmd` / `npx.cmd`.
- Firebase deploy cảnh báo *Unable to check whether firebasehosting.googleapis.com is enabled* (thiếu role `serviceusage.serviceUsageConsumer`): deploy vẫn thành công, bỏ qua được.
- `npm warn EBADENGINE superstatic@10 requires node 20 || 22 || 24`: do Node 26; không ảnh hưởng, nên dùng Node 22 LTS ở máy mới.
- Git cảnh báo `LF will be replaced by CRLF`: vô hại trên Windows.
- Trình duyệt đã từng lưu model `gemini-4-hydrogen` sẽ giữ lựa chọn cũ; đổi lại trong Cài đặt nếu muốn `gemini-4-neon`.
- Đã sửa trước đó: trùng `case 'scene-hotel-lobby'` (đổi thành `scene-hotel-checkin`), tab trong hộp thoại Nạp ETS bị cắt ở 1280×800 (thêm `flexWrap`), cảnh báo bundle >500 kB (đã tách chunk).
