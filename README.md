# forge-buoi4

Forge app **Custom UI** cho Jira với module `jira:issuePanel` — hiển thị panel **Hello World** trên mọi issue.

## Chức năng

- Issue panel **Hello World** trong trang chi tiết Jira issue.
- Frontend React (Vite) gọi resolver `getText` qua `@forge/bridge`.
- Resolver trả về `"Hello, world!"` từ backend Forge.

## Cấu trúc thư mục

```
forge-buoi4/
├── manifest.yml          # Khai báo jira:issuePanel + resource Custom UI
├── src/
│   └── index.js          # Resolver backend (getText)
├── static/
│   └── app/              # React Custom UI (Vite)
│       ├── vite.config.js
│       ├── index.html
│       ├── package.json
│       ├── src/
│       │   ├── main.jsx
│       │   └── App.jsx
│       └── build/        # Output sau npm run build (deploy lên Forge)
├── package.json
└── README.md
```

| File | Mô tả |
| --- | --- |
| `manifest.yml` | `jira:issuePanel` → resource `main` → `static/app/build` |
| `src/index.js` | Resolver `getText` trả về `"Hello, world!"` |
| `static/app/vite.config.js` | `base: './'` — bắt buộc để asset load đúng trên Forge CDN |
| `static/app/src/App.jsx` | UI Hello World + gọi `invoke('getText')` |

## Yêu cầu

- Node.js 20+ (khuyến nghị 22)
- [Forge CLI](https://developer.atlassian.com/platform/forge/getting-started/)
- Jira Cloud dev site

## Cài đặt lần đầu

```bash
# Root — backend dependencies
npm install

# Custom UI — frontend dependencies
cd static/app && npm install && cd ../..

# Đăng ký app (chỉ lần đầu, cần chọn Developer Space)
forge register forge-buoi4
```

## Build Custom UI

Mỗi khi sửa code frontend, build lại trước khi deploy:

```bash
cd static/app && npm run build
```

Kiểm tra `static/app/build/index.html` — script phải dùng đường dẫn tương đối (`./assets/...`), không phải `/assets/...`.

## Deploy và cài lên Jira

```bash
# Từ thư mục gốc forge-buoi4
forge deploy
forge install --site <your-site>.atlassian.net --product jira
```

App đã deploy lên **development** và cài trên `khangnd97.atlassian.net`.

## Kiểm tra trên Jira

1. Mở Jira dev site: https://khangnd97.atlassian.net
2. Tạo hoặc mở một issue bất kỳ.
3. Tìm panel **Hello World (DEVELOPMENT)** trên trang issue.
4. Panel phải hiển thị:
   - Tiêu đề **Hello World**
   - Nội dung **Hello, world!** (sau khi resolver trả về)

## Lệnh hữu ích

```bash
forge lint
forge deploy
forge install --upgrade
forge tunnel          # dev local với hot reload
forge logs
```

## Ghi chú kỹ thuật

- **Custom UI** chạy trong iframe; Forge host static assets từ thư mục `build/`.
- `vite.config.js` phải có `base: './'` để tránh lỗi MIME type khi deploy.
- Không dùng `<base href="/">` trong `index.html`.
- Sau mỗi thay đổi frontend: `cd static/app && npm run build` rồi `forge deploy`.

## App ID

```
ari:cloud:ecosystem::app/81794786-a4d4-42bd-abed-9eb9ddfa19a0
```
