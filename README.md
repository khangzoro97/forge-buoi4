# forge-buoi4

Forge app **Custom UI** cho Jira với module `jira:issuePanel` — hiển thị thông tin issue và debug context trực tiếp từ frontend.

## Chức năng

- Issue panel **Hello World** trên trang chi tiết Jira issue.
- Dùng `getContext()` (từ `@forge/bridge` view API) để lấy context và hiển thị bảng **Debug Context**.
- Dùng `requestJira()` (không dùng `invoke`) để gọi Jira REST API lấy chi tiết issue.
- Hiển thị: **key**, **summary**, **status**, **priority**, **assignee**, **created date**.
- CSS tùy chỉnh: bảng có border, alternating row colors, hover effect — không làm được trong UI Kit.
- Sau khi load xong, gọi `showFlag()` với message `Issue loaded: PROJ-123`.

## Bridge APIs sử dụng

| API | Mục đích |
| --- | --- |
| `view.getContext()` | Lấy context (issue key, project, accountId, siteUrl, …) |
| `requestJira()` | Gọi `GET /rest/api/3/issue/{key}` với quyền user hiện tại |
| `showFlag()` | Hiển thị flag thông báo sau khi load issue thành công |

## Cấu trúc thư mục

```
forge-buoi4/
├── manifest.yml
├── src/
│   └── index.js              # Resolver (giữ cho issuePanel module)
├── static/
│   └── app/
│       ├── vite.config.js
│       ├── index.html
│       ├── package.json
│       ├── src/
│       │   ├── main.jsx
│       │   ├── App.jsx       # getContext + requestJira + showFlag
│       │   └── App.css       # Custom table styling
│       └── build/
├── package.json
└── README.md
```

## Yêu cầu

- Node.js 20+ (khuyến nghị 22)
- [Forge CLI](https://developer.atlassian.com/platform/forge/getting-started/)
- Jira Cloud dev site
- Scope `read:jira-work` (đã khai báo trong `manifest.yml`)

## Cài đặt lần đầu

```bash
npm install
cd static/app && npm install && cd ../..
forge register forge-buoi4
```

## Build Custom UI

```bash
cd static/app && npm run build
```

`vite.config.js` phải có `base: './'` để asset load đúng trên Forge CDN.

## Deploy và cài lên Jira

```bash
forge deploy
forge install --site <your-site>.atlassian.net --product jira
```

Nếu thêm scope mới, upgrade installation:

```bash
forge install --upgrade --site <your-site>.atlassian.net --product jira
```

App đã cài trên `khangnd97.atlassian.net`.

## Kiểm tra trên Jira

1. Mở https://khangnd97.atlassian.net và mở một issue bất kỳ.
2. Tìm panel **Hello World (DEVELOPMENT)**.
3. Xác nhận:
   - Bảng **Debug Context** hiển thị accountId, issue.key, project.key, …
   - Bảng **Issue Details** hiển thị key, summary, status, priority, assignee, created.
   - Bảng có border và màu xen kẽ từng dòng.
   - Flag xanh **Issue loaded: KEY-123** xuất hiện sau khi load xong.

## Luồng dữ liệu

```
App mount
  → getContext()           → hiển thị Debug Context table
  → requestJira(/issue/…)  → parse fields → hiển thị Issue Details table
  → showFlag()             → "Issue loaded: PROJ-123"
```

## Lệnh hữu ích

```bash
forge lint
forge deploy
forge install --upgrade
forge tunnel
forge logs
```

## Ghi chú kỹ thuật

- `requestJira()` chạy với quyền **user hiện tại**, không phải app — user phải có quyền xem issue.
- Custom UI chạy trong iframe; CSS tùy chỉnh hoàn toàn tự do so với UI Kit.
- Sau mỗi thay đổi frontend: `cd static/app && npm run build` rồi `forge deploy`.

## App ID

```
ari:cloud:ecosystem::app/81794786-a4d4-42bd-abed-9eb9ddfa19a0
```
