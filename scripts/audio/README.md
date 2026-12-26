# Giọng đọc tự nhiên cho phần Nghe

`public/audio/v1/*.mp3` là file giọng đọc tạo sẵn cho mọi bài nghe trong ngân hàng đề, `src/data/audioManifest.json`
ghi giây bắt đầu của từng dòng thoại. App tìm file theo khóa tính từ chính lời thoại (`src/utils/audioClips.ts`), nên:

- sửa lời thoại hoặc thêm câu mới mà chưa tạo file thì bài đó tự đọc bằng giọng máy, không phát nhầm bản cũ;
- chạy lại script chỉ tạo các bài còn thiếu và xóa file không còn dùng.

Phần Aptis gồm bài Nghe của các đề và bài học, câu hỏi và bài mẫu Nói, câu ví dụ và câu đọc theo trong bài học
(`modelLines` trong `src/utils/audioClips.ts` chia dòng giống nhau cho app và script).

Giọng: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (giấy phép Apache 2.0), chạy trên máy, không cần khóa API.
Kokoro không có giọng Úc: vai `AU` dùng giọng Anh và app ghi nhãn `UK` khi phát.

## Tạo file cho câu mới

Cần Python 3.12, ffmpeg, Node 22 và khoảng 400 MB cho mô hình.

```sh
python3.12 -m venv ~/kokoro/venv
~/kokoro/venv/bin/pip install kokoro-onnx "misaki[en]>=0.9" \
  https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
~/kokoro/venv/bin/pip uninstall -y spacy-curated-transformers curated-transformers   # không dùng, hay lỗi với torch mới
cd ~/kokoro && for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done

# Trong thư mục repo:
node scripts/audio/export-lines.mjs /tmp/lines.json
~/kokoro/venv/bin/python scripts/audio/generate.py /tmp/lines.json --models ~/kokoro
```

`--only '^x5-'` chỉ tạo các bài có id khớp, `--force` tạo lại cả bài đã có. Tên riêng đọc sai thì thêm vào `FIXES`
trong `generate.py`. Đổi giọng của file đã phát hành thì đổi thư mục `v1` thành `v2` (ở `generate.py` và
`src/utils/recordedAudio.ts`), vì trình duyệt giữ bản cũ rất lâu.
