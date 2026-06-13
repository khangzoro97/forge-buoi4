# forge-buoi4 — Sprint Dashboard

Forge **Custom UI** app với module `jira:projectPage` — 3 subpages (Overview, Burndown Chart, Issues), routing qua `view.createHistory()` + `react-router`, biểu đồ Recharts.

## Subpages

| Sidebar | Route | Nội dung |
| --- | --- | --- |
| Overview | `/overview` | Sprint name, start/end date, tổng số issues |
| Burndown Chart | `/burndown` | Recharts LineChart — Ideal vs Actual (mock) |
| Issues | `/issues` | Bảng HTML sort theo Key |

## Routing

- `view.createHistory()` tạo history object đồng bộ URL Jira ↔ iframe.
- `react-router` `Router` nhận `navigator`, `location`, `navigationType` từ Forge history.
- `ForgeLink` dùng `useNavigate()` — click sidebar không reload trang.
- F5 tại `/burndown` → Forge khôi phục pathname → render đúng `BurndownPage`.
- Browser Back → `history.listen` cập nhật → quay trang trước.

## Cấu trúc

```
static/app/src/
├── App.jsx                 # createHistory + Router
├── components/
│   ├── Sidebar.jsx
│   └── ForgeLink.jsx
├── pages/
│   ├── OverviewPage.jsx
│   ├── BurndownPage.jsx
│   └── IssuesPage.jsx
└── data/mockData.js
```

## Chạy

```bash
npm install
cd static/app && npm install && npm run build && cd ../..
forge deploy
forge install --upgrade --site khangnd97.atlassian.net --product jira
```

Dev hot reload: `npm run dev` (Vite :5173 + forge tunnel).

## Checklist routing

- [ ] Click **Overview** → hiển thị sprint stats
- [ ] Click **Burndown Chart** → LineChart Ideal vs Actual
- [ ] F5 tại `/burndown` → vẫn BurndownPage (không về Overview)
- [ ] Browser **Back** → quay trang trước đúng

Mở: Project → tab **Sprint Dashboard (DEVELOPMENT)**.

## App ID

`ari:cloud:ecosystem::app/81794786-a4d4-42bd-abed-9eb9ddfa19a0`
