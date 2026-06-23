# Đếm Ngược Lễ Việt Nam

> Đếm ngược đến các ngày lễ Việt Nam theo thời gian thực.  
> Real-time countdown to Vietnamese public holidays.

---

## Tiếng Việt

### Giới thiệu

**Đếm Ngược Lễ Việt Nam** là ứng dụng web hiển thị đếm ngược thời gian thực đến các kỳ nghỉ lễ chính thức của nhà nước Việt Nam. Xem còn bao nhiêu ngày, bao nhiêu ngày làm việc đến kỳ nghỉ tiếp theo — cùng toàn bộ lịch lễ từ 2024 đến 2027.

### Tính năng

- **Đếm ngược thời gian thực** — hiển thị ngày / giờ / phút / giây đến kỳ nghỉ lễ tiếp theo
- **Ngày làm việc còn lại** — tự động tính bỏ qua thứ Bảy và Chủ Nhật
- **Thanh tiến trình** — hiển thị vị trí hiện tại giữa hai kỳ nghỉ liên tiếp
- **Thống kê nhanh** — tổng ngày lễ trong năm, số ngày nghỉ còn lại, số kỳ lễ đã qua
- **Danh sách đầy đủ** — tất cả ngày lễ kèm badge trạng thái (Tiếp theo / Hôm nay / Đã qua)
- **Chuyển năm** — xem lịch lễ các năm 2024 đến 2027
- **Đồng hồ sống động** — cập nhật từng giây trên thanh tiêu đề
- **Chủ đề giao diện** — Sáng / Tối / Theo hệ thống
- **Song ngữ** — Tiếng Việt và Tiếng Anh
- **PWA** — cài đặt như ứng dụng native, hỗ trợ offline

### Ngày lễ được hỗ trợ

| Ngày lễ | Ngày |
|---|---|
| Tết Dương lịch | 1/1 |
| Tết Nguyên Đán | Theo âm lịch (7 ngày) |
| Giỗ Tổ Hùng Vương | 10/3 âm lịch |
| Ngày Giải phóng 30/4 | 30/4 |
| Quốc tế Lao động 1/5 | 1/5 |
| Quốc khánh 2/9 | 2/9 |

> Dữ liệu bao gồm các năm 2024, 2025, 2026, 2027 theo lịch nghỉ lễ nhà nước.

### Cách dùng

1. Mở `index.html` trong trình duyệt, hoặc deploy lên web server / GitHub Pages
2. Trang tự động hiển thị kỳ nghỉ lễ gần nhất với đồng hồ đếm ngược
3. Cuộn xuống để xem danh sách toàn bộ ngày lễ trong năm
4. Dùng nút `<` `>` để chuyển xem lịch các năm khác
5. Nhấn icon mặt trăng/mặt trời để đổi chủ đề sáng/tối
6. Nhấn nút `EN` / `VI` để chuyển ngôn ngữ

### Cấu trúc file

```
vn-holidays/
├── index.html          ← Giao diện chính
├── style.css           ← CSS với bảng màu cờ đỏ sao vàng, dark mode
├── app.js              ← Logic đếm ngược, dữ liệu ngày lễ, i18n
├── sw.js               ← Service Worker (PWA offline)
├── manifest.json       ← PWA manifest
├── generate_icons.py   ← Script tạo icon squircle (Python/Pillow)
├── icons/              ← Icon ứng dụng các kích cỡ (72–512px)
└── README.md           ← Tài liệu này
```

### Cài đặt PWA

Trên Chrome / Edge: trình duyệt sẽ hiển thị nút **Cài đặt ứng dụng** trên thanh địa chỉ khi bạn mở trang qua HTTPS hoặc localhost. Nhấn vào để cài như ứng dụng native.

### Tạo lại icon

```bash
pip install Pillow
python3 generate_icons.py
```

### Tác giả

- **Tác giả**: trongsigmaprovip  
- **AI hỗ trợ**: Claude (Anthropic)

---

## English

### Introduction

**Vietnamese Holiday Countdown** is a real-time web app that counts down to official Vietnamese public holidays. See how many days — and how many working days — remain until the next holiday, alongside a full calendar from 2024 to 2027.

### Features

- **Real-time countdown** — days / hours / minutes / seconds to the next holiday
- **Working days remaining** — automatically excludes Saturdays and Sundays
- **Progress bar** — shows your position between the previous and next holiday
- **Quick stats** — total holidays this year, days off remaining, holidays passed
- **Full list** — all holidays with status badges (Next / Today / Passed)
- **Year navigation** — browse holiday calendars for 2024–2027
- **Live clock** — updates every second in the header
- **Themes** — Light / Dark / System
- **Bilingual** — Vietnamese and English
- **PWA** — installable as a native-like app with offline support

### Supported Holidays

| Holiday | Date |
|---|---|
| New Year's Day | January 1 |
| Lunar New Year (Tết) | Lunar calendar (7 days) |
| Hung Kings' Commemoration | Lunar March 10 |
| Reunification Day | April 30 |
| International Labour Day | May 1 |
| National Day | September 2 |

> Data covers 2024, 2025, 2026, and 2027 based on official government announcements.

### How to Use

1. Open `index.html` in a browser, or deploy to a web server / GitHub Pages
2. The page automatically shows the nearest upcoming holiday with a live countdown
3. Scroll down to see all holidays for the current year
4. Use `<` `>` buttons to browse other years
5. Click the moon/sun icon to toggle light/dark theme
6. Click `VI` / `EN` to switch language

### File Structure

```
vn-holidays/
├── index.html          ← Main HTML shell
├── style.css           ← CSS with red-gold national palette, dark mode
├── app.js              ← Countdown logic, holiday data, i18n
├── sw.js               ← Service Worker (PWA offline)
├── manifest.json       ← PWA manifest
├── generate_icons.py   ← Squircle icon generator (Python/Pillow)
├── icons/              ← App icons in all sizes (72–512px)
└── README.md           ← This file
```

### PWA Installation

On Chrome / Edge: the browser shows an **Install app** button in the address bar when the page is served over HTTPS or localhost. Click it to install as a native-like app.

### Regenerate Icons

```bash
pip install Pillow
python3 generate_icons.py
```

### Author

- **Author**: trongsigmaprovip  
- **AI**: Claude (Anthropic)

---

*Built with Be Vietnam Pro · Vanilla HTML/CSS/JS · Material Design inspired · PWA*
