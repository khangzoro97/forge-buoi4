# forge-buoi4 — So sánh UI Kit vs Custom UI

Cùng feature **Sprint Dashboard** (Overview, Burndown, Issues), hai cách triển khai:

| Branch | Stack | Navigation |
| --- | --- | --- |
| `bt-4` | Custom UI + Vite + Recharts + react-router | Sidebar subpages + `createHistory()` |
| `bt-5` | UI Kit + `@forge/react` LineChart/DynamicTable | Tabs trong một trang |

---

## So sánh thực tế

### Thời gian setup

| | Custom UI (`bt-4`) | UI Kit (`bt-5`) |
| --- | --- | --- |
| **Khởi tạo** | Forge template + `static/app` Vite + cài Recharts, react-router | Chỉ `src/frontend/*.jsx` + `@forge/react` |
| **Cấu hình thêm** | `vite.config.js` (`base: './'`), `tunnel.port`, routing boilerplate ~80 dòng | Không cần build frontend, không tunnel cho UI |
| **Ước lượng** | **~45–60 phút** (routing, sidebar, Recharts, tunnel) | **~20–30 phút** (1 file JSX, Tabs, LineChart) |

### Dòng code (frontend)

| | Custom UI | UI Kit |
| --- | --- | --- |
| **File chính** | 9 file (`App`, 3 pages, Sidebar, CSS, mockData, …) | 1 file `sprint-dashboard.jsx` |
| **Dòng JSX/JS/CSS** | **~457** (chỉ `static/app/src`) | **~173** |
| **Tổng kèm manifest/resolver** | **~705** | **~206** |
| **Dependencies frontend** | react-router, recharts, vite toolchain | (bundled trong `@forge/react`) |

### Performance / thời gian load

| | Custom UI | UI Kit |
| --- | --- | --- |
| **Bundle deploy** | `build/assets/*.js` ≈ **656 KB** (Recharts chiếm phần lớn) | Không có static bundle — Forge render server-side |
| **Build trước deploy** | `npm run build` ~**4 giây** | Không cần |
| **Deploy (đo thực tế)** | ~**43 giây** (build + deploy v3.2.0) | ~**71 giây** (deploy v3.3.0, không build — biến động theo mạng) |
| **Cảm nhận trên Jira** | Spinner iframe → tải JS lớn → render chart | Tabs + chart hiện nhanh hơn, giao diện native Jira |

Custom UI **nặng hơn ở client** vì phải tải Recharts (~600KB+). UI Kit **nhẹ hơn cho user** nhưng **ít tùy biến visual**.

### Routing & navigation

| | Custom UI | UI Kit |
| --- | --- | --- |
| **Subpages trong manifest** | ✅ `pages: overview/burndown/issues` | ❌ Chỉ Custom UI hỗ trợ |
| **URL deep link / F5** | ✅ `/burndown` giữ đúng trang | ⚠️ Dùng Tabs — không có URL riêng từng tab |
| **Browser Back** | ✅ Qua `createHistory()` | ⚠️ Tab state, không sync URL |

---

## Chạy từng phiên bản

### Custom UI — branch `bt-4`

```bash
git checkout bt-4
cd static/app && npm install && npm run build && cd ../..
forge deploy
npm run dev   # Vite :5173 + forge tunnel
```

### UI Kit — branch `bt-5` (hiện tại)

```bash
git checkout bt-5
npm install
forge deploy
forge tunnel  # chỉ backend resolver; UI rebuild tự động
```

Mở project → tab **Sprint Dashboard (DEVELOPMENT)** trên `khangnd97.atlassian.net`.

---

## Nhận xét cá nhân — khi nào chọn gì?

### Chọn **UI Kit** khi:

- App nằm **trong hệ sinh thái Jira** — bảng, chart, form, flag đủ dùng.
- Cần **ship nhanh**, ít code, **không cần build frontend**.
- Team quen React nhưng **không muốn maintain** Vite/tunnel/CSS.
- Chart/table **chuẩn Atlassian Design System** là đủ (LineChart Ideal vs Actual OK).
- Không cần **URL routing phức tạp** giữa subpages — Tabs là đủ.

### Chọn **Custom UI** khi:

- Cần **CSS/layout tùy ý** (gradient, font riêng, sidebar custom) — UI Kit không làm được.
- Cần **thư viện bên thứ ba** (Recharts nâng cao, D3, TanStack Table, AG Grid…).
- Cần **subpages + routing** (`createHistory`, F5, Back) tích hợp URL Jira.
- App **giống product riêng** hơn là extension Jira.

### Kết luận ngắn

Với **Sprint Dashboard** đơn giản (stats + 1 chart + bảng sort), **UI Kit thắng** về tốc độ phát triển và code gọn (~173 vs ~457 dòng). **Custom UI thắng** khi cần sidebar routing thật, styling tự do, và chart tùy biến sâu — đổi lại chi phí setup, bundle size, và vòng deploy/build dài hơn.

---

## App ID

`ari:cloud:ecosystem::app/81794786-a4d4-42bd-abed-9eb9ddfa19a0`
