# forge-buoi4

Forge app **Custom UI** cho Jira với module `jira:issuePanel` — hiển thị thông tin issue, debug context, và hỗ trợ **hot reload** qua `forge tunnel` + Vite.

## Chức năng

- Issue panel **Hello World** trên trang chi tiết Jira issue.
- `getContext()` → bảng **Debug Context**.
- `requestJira()` → lấy key, summary, status, priority, assignee, created date.
- CSS tùy chỉnh (border, alternating rows, gradient, font Georgia/Courier).
- `showFlag()` sau khi load: `Issue loaded: PROJ-123`.
- Component **DevBanner** — demo hot reload khi dev.

## Dev workflow: forge tunnel + Vite

Chạy song song từ thư mục gốc:

```bash
npm run dev
```

Lệnh này khởi động **Vite** (`localhost:5173`) và **forge tunnel** cùng lúc. `manifest.yml` đã cấu hình `tunnel.port: 5173` để Forge proxy request Custom UI về Vite dev server thay vì thư mục `build/`.

**Workflow:** deploy manifest một lần (khi thêm `tunnel.port`) → chạy `npm run dev` → mở issue trên Jira (Chrome/Firefox, cùng máy chạy tunnel) → sửa CSS hoặc thêm component → Vite HMR cập nhật ngay, **không cần `npm run build` hay `forge deploy`**.

**Lợi ích:** feedback tức thì (~1–2 giây) thay vì chu kỳ build + deploy (~43 giây). Phù hợp khi tinh chỉnh UI, thử layout/font/màu, hoặc thêm component mới. Chỉ cần deploy lại khi đổi `manifest.yml`, scope, hoặc backend resolver.

| Cách | Thời gian ước lượng | Khi nào dùng |
| --- | --- | --- |
| **Tunnel + Vite** | ~1–2 giây (HMR) | Dev UI: CSS, component, layout |
| **Build + deploy** | ~43 giây (đo thực tế) | Đổi manifest, scope, backend, release |

> Lưu ý: tunnel chỉ hoạt động trên Chrome/Firefox, cùng máy chạy CLI, app đã deploy ít nhất một lần. Đổi `manifest.yml` → `forge deploy` trước khi tunnel nhận config mới.

## Cấu trúc

```
forge-buoi4/
├── manifest.yml              # tunnel.port: 5173
├── src/index.js
├── static/app/
│   ├── vite.config.js        # base: './', server.port: 5173
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── DevBanner.jsx     # component demo hot reload
└── package.json              # npm run dev (concurrently)
```

## Yêu cầu

- Node.js 22
- Forge CLI
- Jira Cloud dev site (`khangnd97.atlassian.net`)

## Cài đặt

```bash
npm install
cd static/app && npm install && cd ../..
```

## Dev (hot reload)

```bash
npm run dev
# hoặc tách 2 terminal:
# Terminal 1: cd static/app && npm run dev
# Terminal 2: forge tunnel
```

Mở issue trên Jira → panel **Hello World (DEVELOPMENT)** → sửa `App.css` hoặc `DevBanner.jsx` → thấy thay đổi ngay.

## Production deploy

```bash
cd static/app && npm run build
cd ../.. && forge deploy
```

## Kiểm tra trên Jira

1. Mở https://khangnd97.atlassian.net → mở một issue.
2. Panel **Hello World (DEVELOPMENT)** hiển thị banner **TUNNEL + VITE**, bảng Debug Context và Issue Details.
3. Khi dev: chạy `npm run dev`, sửa CSS → màu/font/layout đổi ngay trên Jira.

## App ID

```
ari:cloud:ecosystem::app/81794786-a4d4-42bd-abed-9eb9ddfa19a0
```
