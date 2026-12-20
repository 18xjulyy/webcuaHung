/* =========================================================
   KHÓA HỌC 4: LẬP TRÌNH FRONT-END (28TECH)
   Nguồn: Thư mục Google Drive "05. LẬP TRÌNH FONT - END (28 TECH)"
   - 8 chặng · 44 bài học (toàn bộ 52 video .mp4 + 44 slide Bai-1..Bai-44.pptx)
   - 8 bộ trắc nghiệm (40 câu) + 16 bài tập thực hành chấm tự động
     (HTML5/CSS3 Flexbox/BEM có tab xem trước Trình duyệt + JS ES6+/DOM/Async/React Reducer)
   ========================================================= */
(function () {
  const v = (id, mb, label = 'Bài giảng') => ({ id, mb, label });
  const slink = (num, id) => ({
    title: `Slide bài giảng: Bai-${num}.pptx`,
    url: `https://drive.google.com/file/d/${id}/view`,
    site: 'Slide PPTX',
  });

  window.FE_COURSE = {
    id: 'fe-28tech',
    badge: 'FE',
    hue: 326,
    title: 'Lập trình Front-end',
    shortTitle: 'Front-end · 28Tech',
    subtitle: '28Tech · 8 chặng · 44 bài (HTML/CSS · Bootstrap · JS · React/Redux)',
    driveFolder: 'https://drive.google.com/drive/folders/1Sg5IYUS7LaKdrpRTSwqZo4I4EOt5MEka',
    homeUrl: 'https://drive.google.com/drive/folders/1Sg5IYUS7LaKdrpRTSwqZo4I4EOt5MEka',
    homeUrlTitle: 'Thư mục Google Drive gốc · Front-end 28Tech',
    homeUrlSub: '52 video bài giảng & thư mục 44 Slide (.pptx)',

    modules: [
      /* ---------------- CHẶNG 01: HTML & HTML5 ---------------- */
      {
        id: 'fm1', hue: 18, title: 'Định hướng & Nền tảng HTML, HTML5',
        desc: 'Làm quen công việc Front-end Developer, cấu trúc tài liệu HTML5, thẻ ngữ nghĩa (Semantic) và biểu mẫu Forms.',
        lessons: [
          {
            n: 'f1', num: 1, title: 'Bài 1 · Giới thiệu, định hướng Front-end & Làm quen HTML',
            tags: ['Định hướng', 'UI/UX', 'HTML'],
            desc: 'Tổng quan lộ trình Front-end, phân biệt UI/UX, cài đặt VS Code và nắm cấu trúc cơ bản của một trang HTML. (Mẹo: nếu file video Bài 1 trên Drive không phát, hãy chuyển sang tab Slide ngay bên cạnh).',
            videos: [
              v('1pZP6KrSMHawovNlW85duNEbU7UfxLSvQ', 0, 'Video · Bài 1'),
              v('1sVQLLCJjhhwVylZRJEHcyGeQEU0TyOvE', 1.1, 'Slide · Bai-1.pptx'),
            ],
            links: [slink(1, '1sVQLLCJjhhwVylZRJEHcyGeQEU0TyOvE')],
          },
          {
            n: 'f2', num: 2, title: 'Bài 2 · HTML, HTML5 (Tiết 1) – Thẻ văn bản, Ảnh, Bảng & Danh sách',
            tags: ['HTML5', 'Table', 'List', 'Media'],
            desc: 'Elements, Attributes, Headings, Paragraphs, Formatting, Links, Images, Video/Audio, Table và List. (Thư mục Drive gốc không có video Bài 2, bạn xem trực tiếp Slide Bai-2.pptx tại khung phát).',
            videos: [
              v('1tLCEXEMU116gx_lKDxRn1x4Gumohi-uv', 1, 'Slide · Bai-2.pptx'),
            ],
            links: [slink(2, '1tLCEXEMU116gx_lKDxRn1x4Gumohi-uv')],
          },
          {
            n: 'f3', num: 3, title: 'Bài 3 · HTML, HTML5 (Tiết 2) – Thẻ Semantic, Block/Inline & Forms',
            tags: ['Semantic HTML', 'Forms', 'Input'],
            desc: 'Phân biệt thẻ Block và Inline, Class & Id, Iframe, các thẻ ngữ nghĩa HTML5 (header, nav, main, section, article, footer) và xây dựng Form nhập liệu.',
            videos: [
              v('1XgOnS88KjdZF5wPu3jiQkcKBCeNEClur', 351, 'Bài giảng · Bài 3'),
            ],
            links: [slink(3, '1blyWZAYsEbbFUirRhaYh3nhyr8ZBoB1z')],
          },
        ],
      },

      /* ---------------- CHẶNG 02: CSS & CSS3 ---------------- */
      {
        id: 'fm2', hue: 208, title: 'CSS3, Flexbox & Thiết kế Responsive',
        desc: 'Trang trí giao diện chuyên nghiệp với Box Model, Position, biến CSS, Flexbox và Media Queries đa thiết bị.',
        lessons: [
          {
            n: 'f4', num: 4, title: 'Bài 4 · CSS, CSS3 cơ bản (Tiết 1) – Selectors, Box Model & Position',
            tags: ['CSS3', 'Box Model', 'Position'],
            desc: 'Cú pháp CSS, 3 cách nhúng CSS, Colors, Backgrounds, Box Model (Margin, Border, Padding), Fonts, Icons, Display, Position, Z-index và Overflow.',
            videos: [
              v('1Bg6o9A9jB4-fegkaOUO_4G170de2gSob', 358, 'Bài giảng · Bài 4'),
            ],
            links: [slink(4, '1Chl-e49IHpomkTwLfIixudNtR-AtLIac')],
          },
          {
            n: 'f5', num: 5, title: 'Bài 5 · CSS, CSS3 cơ bản (Tiết 2) – Combinators, Pseudo & Specificity',
            tags: ['Pseudo-class', 'Units', 'Specificity'],
            desc: 'Bộ chọn kết hợp, Pseudo-classes (:hover, :focus, :nth-child), Pseudo-elements (::before, ::after), đơn vị rem/em/vh/vw, độ ưu tiên Specificity và hàm calc().',
            videos: [
              v('1EvSapNzObRLD1e98NDxJtn2mNtg8lgLm', 359, 'Bài 5 · Tiết 1'),
              v('14JgZEGLREtvC5zatg4dupRB9qDCD2gUJ', 414, 'Bài 5 · Tiết 2'),
            ],
            links: [slink(5, '1Foy1d4VswKZLnGious1Ip_W0q9KM0C5b')],
          },
          {
            n: 'f6', num: 6, title: 'Bài 6 · CSS, CSS3 nâng cao (Tiết 1) – Biến CSS, Flexbox & Media Queries',
            tags: ['CSS Variables', 'Flexbox', 'Responsive'],
            desc: 'Khai báo biến CSS (--var), thuộc tính box-sizing: border-box, dàn trang linh hoạt với Flexbox và viết Media Queries cho Mobile/Tablet/Desktop.',
            videos: [
              v('1kGhAM8hFSR1esY6cEVW9EiUMKGTxAQJ8', 355, 'Bài giảng · Bài 6'),
            ],
            links: [slink(6, '1uwmVR25I4--AjrcrotXf7O50e1iegKl4')],
          },
          {
            n: 'f7', num: 7, title: 'Bài 7 · CSS, CSS3 nâng cao (Tiết 2) – Kỹ thuật Layout & Giao Project Mini 1',
            tags: ['Layout', 'Animation', 'Project Mini 1'],
            desc: 'Hoàn thiện kỹ thuật dựng khung giao diện phức tạp, hiệu ứng chuyển động mượt mà và phân tích yêu cầu cắt giao diện Project Mini 1.',
            videos: [
              v('1gyECyu14vUj_Dx7NnEoRoeKUheBm_jlL', 368, 'Bài giảng · Bài 7'),
            ],
            links: [slink(7, '1d7ZyLzEoFuy3gChjbqO25erEMlQvNka_')],
          },
          {
            n: 'f8', num: 8, title: 'Bài 8 · Ôn tập tổng hợp HTML5, CSS3 & Dựng giao diện thực tế',
            tags: ['HTML5', 'CSS3', 'Thực hành'],
            desc: 'Hệ thống hoá toàn bộ kiến thức HTML/CSS cốt lõi và luyện tập cắt các thành phần giao diện thực tế trước khi học CSS Framework.',
            videos: [
              v('1bpvM6UxXJjcDagZAO6NK2T1AuDa8Bi7s', 417, 'Bài giảng · Bài 8'),
            ],
            links: [slink(8, '1jjVKhf3fm2pU-afeUD2DfNt4UT445XHW')],
          },
        ],
      },

      /* ---------------- CHẶNG 03: BOOTSTRAP, PROJECT 1-2 & GIT ---------------- */
      {
        id: 'fm3', hue: 264, title: 'Bootstrap 4/5, Project Mini 1–2 & Git/GitHub',
        desc: 'Tăng tốc dựng giao diện Responsive với Bootstrap Grid & Components, thực chiến 2 Project từ Figma và quản lý code với Git.',
        lessons: [
          {
            n: 'f9', num: 9, title: 'Bài 9 · Bootstrap (Tiết 1) – Tích hợp & Hệ thống lưới Grid System',
            tags: ['Bootstrap', 'Grid System'],
            desc: 'Cơ chế 12 cột của Bootstrap (container, row, col-sm/md/lg/xl) giúp chia bố cục tương thích đa màn hình cực nhanh.',
            videos: [
              v('1e1JXlET24Ff8WXZZrjz9MhGkVgUBnepN', 369, 'Bài giảng · Bài 9'),
            ],
            links: [slink(9, '1gxZVz82Ee8jZU6tdJVZJ74_fv3vS8SE0')],
          },
          {
            n: 'f10', num: 10, title: 'Bài 10 · Bootstrap (Tiết 2) – Các Components cốt lõi',
            tags: ['Bootstrap', 'Modal', 'Carousel', 'Forms'],
            desc: 'Sử dụng và tuỳ biến Alerts, Badges, Buttons, Cards, Carousel, Collapse/Accordion, Dropdowns, Forms và Modal.',
            videos: [
              v('1Um7Xy9IZAZHLdECWGTQMAwVYoA8wwQH4', 318, 'Bài giảng · Bài 10'),
            ],
            links: [slink(10, '19rivVL0hCtgRgI_AqxvNIY9elQsu1FXQ')],
          },
          {
            n: 'f11', num: 11, title: 'Bài 11 · Chữa chi tiết Project Mini 1 (Cắt giao diện Responsive)',
            tags: ['Project Mini 1', 'Figma to HTML/CSS'],
            desc: 'Phân tích từng bước cắt giao diện website từ thiết kế mẫu, tổ chức CSS sạch và xử lý Responsive chuẩn trên di động.',
            videos: [
              v('1S6XEfG4H0ftEWX2OhZl3g8mmeGU5QSeS', 320, 'Bài 11 · Phần 1'),
              v('1Vn0nEiSCcm7O3ErLdSXz2UYSni-dp_ES', 274, 'Bài 11 · Phần tiếp theo'),
            ],
            links: [slink(11, '13LrsOa3_xxZ0oEODbMFJEXpHwjmb7LRs')],
          },
          {
            n: 'f12', num: 12, title: 'Bài 12 · Bootstrap (Tiết 3) – Navbar, Pagination, Toasts & Tooltips',
            tags: ['Bootstrap', 'Navbar', 'Tooltips'],
            desc: 'Xây dựng thanh điều hướng thu gọn trên mobile (Navbar), phân trang, thông báo nổi Toasts và gợi ý Tooltips.',
            videos: [
              v('1OYrFmtv5HBct8SqHSsO_evqXSaQlYmr9', 329, 'Bài giảng · Bài 12'),
            ],
            links: [slink(12, '137CBiWBvDHwURkV4Gc4GK9stSYZQmkGs')],
          },
          {
            n: 'f13', num: 13, title: 'Bài 13 · Bootstrap (Tiết 4) – Utilities, Bootstrap 5 & Giao Project Mini 2',
            tags: ['Bootstrap 5', 'Utilities', 'Project Mini 2'],
            desc: 'Hệ thống class tiện ích (Spacing, Flex, Display, Colors), những nâng cấp quan trọng trên Bootstrap 5 và đề bài Project Mini 2.',
            videos: [
              v('12joelDIQynvuJPPv-fQHIMWSjumuBQQy', 262, 'Bài giảng · Bài 13'),
            ],
            links: [slink(13, '1Hq5B9QFMfqLg1rXowgbgofzxQrfEAfCW')],
          },
          {
            n: 'f14', num: 14, title: 'Bài 14 · Quản lý mã nguồn với Git, GitHub & Deploy Website',
            tags: ['Git', 'GitHub', 'Vercel', 'Deploy'],
            desc: 'Quy trình làm việc với Git (init, add, commit, branch, merge), đẩy code lên GitHub và triển khai miễn phí lên Vercel / Cloudflare Pages.',
            videos: [
              v('1k0fGjq4-6a_G2q0RfF58uCjwrc2Po7WF', 81, 'Bài 14 · Video 1'),
              v('1PmhXNXIjndK5HLQYISFVrYw1oftkDDqP', 301, 'Bài 14 · Video 2'),
            ],
            links: [slink(14, '1BvvS5ZNBpaN1E43LAZISnupEkvNrLTuV')],
          },
          {
            n: 'f15', num: 15, title: 'Bài 15 · Chữa bài tập Project Mini 2 hoàn chỉnh',
            tags: ['Project Mini 2', 'Bootstrap', 'Deploy'],
            desc: 'Hoàn thiện toàn bộ các khối giao diện của Project Mini 2, tối ưu hiển thị và đưa sản phẩm thực tế lên Internet.',
            videos: [
              v('19xKkUjHezEYOLdiO1ndhYFol2QPZzJa7', 164, 'Buổi 1 · Phần 1'),
              v('1u1rQJrhG8SjpvO4L9sf1kTVOjqsMh0Bs', 79, 'Buổi 1 · Phần 2'),
              v('1EmGVCRhh6hxP-EktaselOSYNupnwlImp', 261, 'Buổi 2'),
            ],
            links: [slink(15, '13k8DYpepvm_BTztTYCSJ1b_TS6FIvZQ9')],
          },
        ],
      },

      /* ---------------- CHẶNG 04: JAVASCRIPT CƠ BẢN & DOM ---------------- */
      {
        id: 'fm4', hue: 46, title: 'JavaScript Cơ bản, BOM & Thao tác DOM',
        desc: 'Xây dựng tư duy lập trình với JavaScript, điều khiển trình duyệt và tạo tương tác sống động trên trang web qua DOM Events.',
        lessons: [
          {
            n: 'f16', num: 16, title: 'Bài 16 · JavaScript cơ bản (Tiết 1) – Biến, Kiểu dữ liệu & Toán tử',
            tags: ['JavaScript', 'Variables', 'Data Types'],
            desc: 'Vai trò của JS, khai báo var/let/const, kiểu nguyên thuỷ & Object/Array, các toán tử số học, so sánh nghiêm ngặt (===) và logic.',
            videos: [
              v('1ESL8LDDatoA1QG4878y8cEhm10yzOIGe', 277, 'Bài giảng · Bài 16'),
            ],
            links: [slink(16, '1pUQFR6brds-SKpOs93uaGTUdFvdcqLHd')],
          },
          {
            n: 'f17', num: 17, title: 'Bài 17 · JavaScript cơ bản (Tiết 2) – Rẽ nhánh & Vòng lặp',
            tags: ['if/else', 'switch', 'for...of', 'Loops'],
            desc: 'Câu điều kiện if/else, switch...case, các vòng lặp for, for...in, for...of, while, break/continue và kiểm tra kiểu bằng typeof.',
            videos: [
              v('1idjis504S6dXG79BoQeMr99EUJje6S5N', 247, 'Bài giảng · Bài 17'),
            ],
            links: [slink(17, '1NB2kv7WSasx5-zqjvelVhTXG_WngeYNk')],
          },
          {
            n: 'f18', num: 18, title: 'Bài 18 · JavaScript cơ bản (Tiết 3) – Hàm, Arrow Function, this & try/catch',
            tags: ['Functions', 'Arrow Function', 'this'],
            desc: 'Function Declaration/Expression, Arrow Function ES6, ngữ cảnh của từ khoá this, các phương thức mảng/chuỗi và xử lý lỗi try...catch.',
            videos: [
              v('1afh0r_2GjtaKbFLvQ-mPj4zK-ybL3QaJ', 255, 'Bài giảng · Bài 18'),
            ],
            links: [slink(18, '10NMhmWaaH93OMrrNPKd5dAIYfrAXSs2m')],
          },
          {
            n: 'f19', num: 19, title: 'Bài 19 · JavaScript cơ bản (Tiết 4) – BOM & Lập lịch setTimeout / setInterval',
            tags: ['BOM', 'window', 'setTimeout'],
            desc: 'Tương tác Browser Object Model (window, screen, location, history), hộp thoại và xử lý tác vụ theo thời gian.',
            videos: [
              v('1MZ0nwUTelXn0wkfmHtSBHVuYbxsfmQ5_', 241, 'Bài giảng · Bài 19'),
            ],
            links: [slink(19, '1UqWiQ8LvnKFJbgZuDPEEaQ9vuNTlVAVv')],
          },
          {
            n: 'f20', num: 20, title: 'Bài 20 · JavaScript cơ bản (Tiết 5) – DOM Document, Elements & DOM CSS',
            tags: ['DOM', 'querySelector', 'classList'],
            desc: 'Truy vấn phần tử bằng querySelector/querySelectorAll, đọc/ghi nội dung, thuộc tính và thay đổi giao diện CSS động bằng JS.',
            videos: [
              v('1_lZjxEeLgfTqnn6GlBW2xH5OEqKnF0Ss', 225, 'Bài giảng · Bài 20'),
            ],
            links: [slink(20, '1SXssPbciHTUDmnGbNWg6pmUIs69zpkIH')],
          },
          {
            n: 'f21', num: 21, title: 'Bài 21 · JavaScript cơ bản (Tiết 6) – DOM Events & addEventListener',
            tags: ['Events', 'addEventListener', 'Bubbling'],
            desc: 'Lắng nghe và xử lý sự kiện click, input, keydown, submit chuyên nghiệp với addEventListener, đối tượng Event và preventDefault().',
            videos: [
              v('1WYUYCKTa3JyHrvfxJ7mxYqlNMVI5s6Kc', 207, 'Bài giảng · Bài 21'),
            ],
            links: [slink(21, '1L9voAkiG7N5fy9HnGswCYWp_H4Oj2wTx')],
          },
        ],
      },

      /* ---------------- CHẶNG 05: JAVASCRIPT NÂNG CAO ---------------- */
      {
        id: 'fm5', hue: 152, title: 'JavaScript Nâng cao (ES6+, Async/Await, Fetch & Storage)',
        desc: 'Làm chủ cơ chế bên dưới của JS (Scope, Hoisting, Closure), ES6 Modules, gọi REST API bất đồng bộ và lưu trữ trình duyệt.',
        lessons: [
          {
            n: 'f22', num: 22, title: 'Bài 22 · JS nâng cao (Tiết 1) – DOM Nodes, Scope, Hoisting, Modules & JSON Server',
            tags: ['ES6 Modules', 'Scope', 'JSON Server'],
            desc: 'Tạo/xoá nút DOM động, phạm vi biến (Block/Function Scope), Hoisting, tách file import/export và dựng API giả lập bằng json-server.',
            videos: [
              v('1dg5WK1GvgdDlL_VI7pq6AuEZudl7tZnn', 217, 'Bài 22 · Buổi 1'),
              v('128jl3UKX-ZNkcfWHpjLZAVNAky-JPFwZ', 269, 'Bài 22 Buổi 2 – Bài 23 Buổi 1'),
            ],
            links: [slink(22, '1dAnVOtFSSVVzDnbOP80NlHcm0LHrGnIA')],
          },
          {
            n: 'f23', num: 23, title: 'Bài 23 · JS nâng cao (Tiết 2) – Callback, Promise, Fetch API & Async/Await',
            tags: ['Promise', 'Async/Await', 'Fetch API'],
            desc: 'Giải quyết Callback Hell bằng Promise, gọi HTTP GET/POST/PATCH/DELETE với Fetch API và viết mã bất đồng bộ sạch đẹp bằng async/await.',
            videos: [
              v('128jl3UKX-ZNkcfWHpjLZAVNAky-JPFwZ', 269, 'Bài 22 Buổi 2 – Bài 23 Buổi 1'),
              v('1gYEfUre94pf_aZysiXP585HIUWByUM4P', 289, 'Bài 23 – Bài 24 Buổi 1'),
            ],
            links: [slink(23, '1OnPuMueSd2MBhZi_V_2XZyTRd9OE6dFN')],
          },
          {
            n: 'f24', num: 24, title: 'Bài 24 · JS nâng cao (Tiết 3) – LocalStorage, Cookie, Closure & Project Mini 3',
            tags: ['localStorage', 'Closure', 'Project Mini 3'],
            desc: 'Lưu trữ dữ liệu phía trình duyệt (localStorage, sessionStorage, Cookie), hiểu sâu Closure và nhận đề tài Project Mini 3.',
            videos: [
              v('1gYEfUre94pf_aZysiXP585HIUWByUM4P', 289, 'Bài 23 – Bài 24 Buổi 1'),
              v('1zFRgvQZnwlKVK7MWba6p_cZBLYcIxcdk', 330, 'Bài 24 · Buổi 2'),
            ],
            links: [slink(24, '1_GLy9zYKxQhV-N2oYfC3ggBarRhh0skE')],
          },
        ],
      },

      /* ---------------- CHẶNG 06: NPM, BEM, SASS & PROJECT 3-4 ---------------- */
      {
        id: 'fm6', hue: 326, title: 'NPM, Quy chuẩn BEM, SASS/SCSS & Project Mini 3–4',
        desc: 'Tổ chức mã nguồn chuẩn doanh nghiệp với trình quản lý gói NPM, quy ước đặt tên class BEM và tiền xử lý SCSS.',
        lessons: [
          {
            n: 'f25', num: 25, title: 'Bài 25 · Package Managers (NPM/Yarn), Chuẩn BEM & Tiền xử lý SASS/SCSS',
            tags: ['NPM', 'BEM', 'SASS/SCSS'],
            desc: 'Quản lý package.json, đặt tên class chuẩn Block__Element--Modifier (BEM) tránh xung đột và dùng biến, nesting, mixin, partials trong SCSS.',
            videos: [
              v('1t0RV7z0Q4ltKpr1FGn1oHXZvAKX6_kVe', 327, 'Bài giảng · Bài 25'),
            ],
            links: [slink(25, '1tre1MYvpKYljU5B3HEou5Py25NiqKamc')],
          },
          {
            n: 'f26', num: 26, title: 'Bài 26 · Chữa chi tiết Project Mini 3 (Web động với JavaScript & REST API)',
            tags: ['Project Mini 3', 'Fetch API', 'Clean Code'],
            desc: 'Xây dựng hoàn chỉnh ứng dụng lấy dữ liệu từ API, tìm kiếm, lọc, phân trang và tối ưu cấu trúc mã JavaScript.',
            videos: [
              v('10tL-tStXvzHYaCCOn28K9BtVKPcGzLS4', 164, 'Bài giảng · Bài 26'),
            ],
            links: [slink(26, '1j_rMSw50n9y0GiNoXfujapSRdd-0Mjmq')],
          },
          {
            n: 'f27', num: 27, title: 'Bài 27 · Chữa chi tiết Project Mini 4 (Ứng dụng chuẩn BEM & kiến trúc SCSS)',
            tags: ['Project Mini 4', 'BEM', 'SCSS'],
            desc: 'Thực hành chia module giao diện bằng SCSS kết hợp BEM, chuẩn bị nền tảng vững chắc trước khi bước vào ReactJS.',
            videos: [
              v('1IxB5uluPtmMDIiOijOWUdFkFAmfMTSqZ', 254, 'Bài giảng · Bài 27'),
            ],
            links: [slink(27, '1U2EiKWbYa7_f6VYjbilZGSA7S0xcE2TK')],
          },
        ],
      },

      /* ---------------- CHẶNG 07: REACTJS & HOOKS ---------------- */
      {
        id: 'fm7', hue: 192, title: 'ReactJS Nền tảng & Toàn tập React Hooks',
        desc: 'Tư duy Component-based, Virtual DOM, JSX, Props và làm chủ toàn bộ bộ Hooks quan trọng nhất của React hiện đại.',
        lessons: [
          {
            n: 'f28', num: 28, title: 'Bài 28 · Giới thiệu ReactJS, Khởi tạo dự án & Ôn tập ES6+ trọng tâm',
            tags: ['ReactJS', 'SPA', 'Destructuring', 'Spread'],
            desc: 'Kiến trúc Single Page Application, Virtual DOM, cấu trúc thư mục dự án React và các cú pháp ES6 dùng liên tục trong React.',
            videos: [
              v('1QJlnHysP4Ulw-dXDBnytQZ77RSXHsLdE', 250, 'Bài giảng · Bài 28'),
            ],
            links: [slink(28, '1vH4D6o_88rdUcp7-A1uMpVu0ptNsCbck')],
          },
          {
            n: 'f29', num: 29, title: 'Bài 29 · JSX, Functional Components, Props & Events trong React',
            tags: ['JSX', 'Components', 'Props'],
            desc: 'Cách JSX biên dịch ra phần tử React, chia nhỏ giao diện thành các Component độc lập, truyền dữ liệu qua Props và bắt sự kiện.',
            videos: [
              v('1778OUD6OwWMoblWk-xsesyAe-y5eq0RX', 260, 'Bài 29 – Bài 30 Buổi 1'),
            ],
            links: [slink(29, '1cqK3N0f4bvdVHgbMYlKS1-g7Y0-ngi21')],
          },
          {
            n: 'f30', num: 30, title: 'Bài 30 · Conditional Rendering, Render Lists (key) & Styling trong React',
            tags: ['Lists & Keys', 'Conditional', 'SCSS in React'],
            desc: 'Hiển thị theo điều kiện, render mảng bằng map() kèm vai trò sống còn của prop key và cách tổ chức CSS/SCSS cho từng Component.',
            videos: [
              v('1778OUD6OwWMoblWk-xsesyAe-y5eq0RX', 260, 'Bài 29 – Bài 30 Buổi 1'),
              v('1R9KSEmgwtD1pBCN7ZMqLkkC-Bc9QocFn', 270, 'Bài 30 Buổi 2 – Bài 31 Buổi 1'),
            ],
            links: [slink(30, '1yB6CcjxnFt1UW1iYOlYyxO4smmGO2R53')],
          },
          {
            n: 'f31', num: 31, title: 'Bài 31 · React Hooks cốt lõi: useState & useEffect',
            tags: ['useState', 'useEffect', 'Lifecycle'],
            desc: 'Quản lý trạng thái bất biến với useState, gọi API và dọn dẹp side-effects với useEffect cùng mảng phụ thuộc (Dependency Array).',
            videos: [
              v('1R9KSEmgwtD1pBCN7ZMqLkkC-Bc9QocFn', 270, 'Bài 30 Buổi 2 – Bài 31 Buổi 1'),
              v('1FCzqoIYaq87KxzpU9E6RxhSDY7tb45jo', 243, 'Bài 31 Buổi 2 – Bài 32 Buổi 1'),
            ],
            links: [slink(31, '1kPevyyTSGrr8h-qmt2t2TGcvYLno1rLR')],
          },
          {
            n: 'f32', num: 32, title: 'Bài 32 · React Hooks nâng cao: useContext, useRef & useCallback',
            tags: ['useContext', 'useRef', 'useCallback'],
            desc: 'Tránh Prop Drilling bằng Context, giữ tham chiếu DOM / giá trị không gây re-render với useRef và tối ưu hàm callback với React.memo + useCallback.',
            videos: [
              v('1FCzqoIYaq87KxzpU9E6RxhSDY7tb45jo', 243, 'Bài 31 Buổi 2 – Bài 32 Buổi 1'),
              v('1bNaWOfZjbXkte5utO_fcbxHlehsve-PN', 75, 'Bài 32 Buổi 2 · Video 1'),
              v('1n6f75FuqAMN2AHQLVndaaslCcyFzcV-U', 92, 'Bài 32 Buổi 2 · Video 2'),
              v('1oK_rvlQ_7LzVP5RDLiOYWx4KGfCpqf23', 90, 'Bài 32 Buổi 2 · Video 3'),
            ],
            links: [slink(32, '1zw06aPUjPmSUVQa-jey_IIfp4h5wT1Go')],
          },
          {
            n: 'f33', num: 33, title: 'Bài 33 · Tối ưu tính toán & State phức tạp với useMemo, useReducer',
            tags: ['useMemo', 'useReducer'],
            desc: 'Ghi nhớ kết quả tính toán nặng bằng useMemo và tổ chức logic cập nhật state nhiều hành động một cách minh bạch với useReducer.',
            videos: [
              v('1i1IDJicfs5jAvAxXRpxNf3mSS8ApQngO', 355, 'Bài giảng · Bài 33'),
            ],
            links: [slink(33, '1fJPk53fPLO63TuAmJmjmLqt6wTuAP4z2')],
          },
          {
            n: 'f34', num: 34, title: 'Bài 34 · Thực hành tổng hợp chuyên sâu về React Hooks',
            tags: ['React Hooks', 'CRUD', 'Custom Hooks'],
            desc: 'Kết hợp nhuần nhuyễn các Hooks để xây dựng ứng dụng CRUD gọi API thật, xử lý Loading, Error, Debounce tìm kiếm.',
            videos: [
              v('1a0q9G-gBohlsmLsh9bpSfGKGcPrv3z16', 250, 'Bài giảng · Bài 34'),
            ],
            links: [slink(34, '18Z95_KE1YpSogGGfLkU1v0DYefsKmzru')],
          },
        ],
      },

      /* ---------------- CHẶNG 08: REDUX, REACT ROUTER, ANT DESIGN & ĐỒ ÁN ---------------- */
      {
        id: 'fm8', hue: 252, title: 'Redux, React Router, Ant Design & Dự án Tổng kết',
        desc: 'Hoàn thiện bộ kỹ năng đi làm Front-end: quản lý State toàn cục với Redux, định tuyến SPA với React Router, Ant Design UI và Đồ án thực tế.',
        lessons: [
          {
            n: 'f35', num: 35, title: 'Bài 35 · Kiến trúc Redux & Luồng dữ liệu một chiều (Store, Action, Reducer)',
            tags: ['Redux', 'Store', 'Reducer'],
            desc: 'Hiểu rõ bài toán Global State trong ứng dụng lớn và vòng đời Action → Dispatch → Reducer thuần khiết → Store → UI.',
            videos: [
              v('1grqsKgGCO5szEpIAJAT07gvVi_nirUTH', 289, 'Bài giảng · Bài 35'),
            ],
            links: [slink(35, '1qwKZEwgg-dFRua8bkkxEz45ep4vwa_Y2')],
          },
          {
            n: 'f36', num: 36, title: 'Bài 36 · Tích hợp Redux với React (useSelector, useDispatch) & Redux Toolkit',
            tags: ['react-redux', 'Redux Toolkit', 'useSelector'],
            desc: 'Kết nối Redux Store vào cây Component React, chia nhiều Reducer và sử dụng cú pháp hiện đại giảm thiểu boilerplate.',
            videos: [
              v('1EIQx0kzd8R-BkL4pkVJYW4BA_gdfn7n2', 312, 'Bài giảng · Bài 36'),
            ],
            links: [slink(36, '1zom9auvALMmbQT5Ht_tn6MdpEyb8e-iT')],
          },
          {
            n: 'f37', num: 37, title: 'Bài 37 · Thực hành xây dựng Giỏ hàng & Quản lý dữ liệu với Redux',
            tags: ['Redux Cart', 'Async State'],
            desc: 'Xây dựng luồng thêm/sửa/xoá sản phẩm trong giỏ hàng, đồng bộ số lượng giữa Header và trang Thanh toán bằng Redux.',
            videos: [
              v('11lIs8W6-jImpl-vIbaDGC75JZ1i67TfF', 299, 'Bài 37 · Buổi 1'),
              v('1f2KL6fVFzSaC08iISBsyhrS8PyAlLvte', 295, 'Bài 37 · Buổi 2'),
            ],
            links: [slink(37, '1jeih6N2fdqoRJtYCZullp96cU14UQUKN')],
          },
          {
            n: 'f38', num: 38, title: 'Bài 38 · React Router (Phần 1) – Điều hướng SPA, Nested Layout & Outlet',
            tags: ['React Router', 'Outlet', 'NavLink'],
            desc: 'Cấu hình react-router-dom v6+, tạo Layout dùng chung bằng Outlet, đánh dấu menu active với NavLink và trang 404.',
            videos: [
              v('1pZ0kH0fM_4BU7sg5OrVkhwMr-rM5oNhl', 305, 'Bài 38 – Bài 39 Buổi 1'),
            ],
            links: [slink(38, '1-ud0j3bdzDcCTCxjyrUSLV74xOhSRmmd')],
          },
          {
            n: 'f39', num: 39, title: 'Bài 39 · React Router (Phần 2) – Dynamic Routes, Protected Routes & useRoutes',
            tags: ['useParams', 'useNavigate', 'Private Route'],
            desc: 'Đọc tham số động với useParams, query string với useSearchParams, điều hướng bằng code (useNavigate) và bảo vệ trang cần đăng nhập.',
            videos: [
              v('1pZ0kH0fM_4BU7sg5OrVkhwMr-rM5oNhl', 305, 'Bài 38 – Bài 39 Buổi 1'),
              v('1mnQYSCPYIwEzW3GTFxm0lO_P-aWNnJXH', 278, 'Bài 39 · Buổi 2'),
            ],
            links: [slink(39, '1fikrxhLraqCIrq0xT7pDWG0ZfOQeEMR2')],
          },
          {
            n: 'f40', num: 40, title: 'Bài 40 · Hệ thống UI Doanh nghiệp với Ant Design (antd)',
            tags: ['Ant Design', 'Dashboard UI', 'Form & Table'],
            desc: 'Dựng nhanh trang quản trị chuyên nghiệp bằng Ant Design: Layout Sider, Grid, Table phân trang/sắp xếp, Form validation, Modal và Notification.',
            videos: [
              v('1aRKVLv503TDdBYrCEyogN8KbLbDKL7YG', 244, 'Bài giảng · Bài 40'),
            ],
            links: [slink(40, '1n1t_vSxFbFvh7I9k9asovJByAeRq7zdC')],
          },
          {
            n: 'f41', num: 41, title: 'Bài 41 · Dự án Tổng kết ReactJS (Phần 1) – Phân tích, Thiết kế API & Khung dự án',
            tags: ['Capstone Project', 'Architecture'],
            desc: 'Thiết kế cơ sở dữ liệu giả lập / API, tổ chức thư mục services, routes, components, helpers và dựng khung giao diện chính.',
            videos: [
              v('1OA3_axLtB_SEYSQAPo8LL1zP1_JeQKVU', 260, 'Bài giảng · Bài 41'),
            ],
            links: [slink(41, '1jQ87CQotlNoclZo-_YwJtOVnhchJfi0J')],
          },
          {
            n: 'f42', num: 42, title: 'Bài 42 · Dự án Tổng kết ReactJS (Phần 2) – Xác thực, Phân quyền & Luồng người dùng',
            tags: ['Capstone Project', 'Auth', 'React Router'],
            desc: 'Xây dựng đăng ký, đăng nhập, lưu phiên làm việc và hoàn thiện các trang chức năng dành cho người dùng cuối.',
            videos: [
              v('1fIXktbRJ_J3BOC8PrE6wkqk2WLboRw5r', 298, 'Bài 42 · Buổi 1'),
              v('1kJbIH82OZPG8cSdXuO1j9xJdN893aRsx', 331, 'Bài 42 Buổi 2 – Bài 43'),
            ],
            links: [slink(42, '1V3d1FUwYhdSybg-GVK9sNzB1vftP1ZI4')],
          },
          {
            n: 'f43', num: 43, title: 'Bài 43 · Dự án Tổng kết ReactJS (Phần 3) – Trang Quản trị Dashboard & Thống kê',
            tags: ['Capstone Project', 'Admin Dashboard', 'Ant Design'],
            desc: 'Xây dựng phân hệ Admin quản lý dữ liệu CRUD, bộ lọc, biểu đồ thống kê với Ant Design và Redux.',
            videos: [
              v('1kJbIH82OZPG8cSdXuO1j9xJdN893aRsx', 331, 'Bài 42 Buổi 2 – Bài 43'),
            ],
            links: [slink(43, '1OzZBfDcuK4GXmQzxhEuy86PXpyXz46Bj')],
          },
          {
            n: 'f44', num: 44, title: 'Bài 44 · Dự án Tổng kết ReactJS (Phần cuối) – Tối ưu, Deploy & Định hướng đi làm',
            tags: ['Deploy', 'Optimization', 'CV Front-end'],
            desc: 'Hoàn thiện dự án, build bản production, triển khai lên Vercel và hướng dẫn trình bày dự án vào CV ứng tuyển Front-end.',
            videos: [
              v('1nPQ7UlEl91aYm0PDzaQ0HCbrCVJa-MBv', 270, 'Bài giảng · Bài 44'),
            ],
            links: [slink(44, '1oyiclSHhTz8oq7tpgpO5LsW1fC_a-F1q')],
          },
        ],
      },
    ],

    resources: [
      { url: 'https://drive.google.com/drive/folders/1RZXuBPaHFwHTERC4WrJT4XidqpQAB3mI', name: 'Thư mục Drive · 44 file .pptx', title: 'Trọn bộ 44 Slide bài giảng (Bai-1 → Bai-44)', module: 'fm1' },
      { url: 'https://developer.mozilla.org/en-US/docs/Web', name: 'developer.mozilla.org', title: 'MDN Web Docs · Tài liệu chuẩn HTML, CSS & JS', module: 'fm2', also: ['fm1', 'fm4', 'fm5'] },
      { url: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/', name: 'getbootstrap.com', title: 'Bootstrap 5 Docs · Grid, Components & Utilities', module: 'fm3' },
      { url: 'https://getbem.com/naming/', name: 'getbem.com', title: 'BEM Naming Cheat Sheet · Quy chuẩn đặt tên Class', module: 'fm6' },
      { url: 'https://react.dev/learn', name: 'react.dev/learn', title: 'React Docs chính thức · Tư duy Hooks hiện đại', module: 'fm7' },
      { url: 'https://redux-toolkit.js.org/tutorials/quick-start', name: 'redux-toolkit.js.org', title: 'Redux Toolkit Quick Start · Quản lý Global State', module: 'fm8' },
      { url: 'https://ant.design/components/overview/', name: 'ant.design', title: 'Ant Design Components · Thư viện UI Doanh nghiệp', module: 'fm8' },
    ],
  };

  /* =========================================================
     TRẮC NGHIỆM & 16 BÀI TẬP THỰC HÀNH FRONT-END (CHẤM TỰ ĐỘNG)
     - Bài tập HTML/CSS/BEM: chấm trực tiếp DOM & getComputedStyle() + xem trước Trình duyệt
     - Bài tập JS/DOM/Async/React/Redux/Router: chạy kiểm thử tự động trong sandbox
     ========================================================= */
  window.FE_EXERCISES = {
    /* ---------------- 01 · HTML & HTML5 ---------------- */
    fm1: {
      quiz: [
        { q: 'Bộ thẻ nào dưới đây đều là các thẻ ngữ nghĩa (Semantic Elements) của HTML5 giúp trình đọc màn hình và công cụ tìm kiếm hiểu bố cục trang?',
          options: ['<div>, <span>, <b>, <i>', '<header>, <nav>, <main>, <article>, <footer>', '<font>, <center>, <big>', '<br>, <hr>, <meta>'],
          answer: 1, explain: 'Các thẻ Semantic mô tả rõ vai trò của từng vùng nội dung thay vì dùng <div> vô nghĩa ở mọi nơi.' },
        { q: 'Điểm khác nhau cốt lõi giữa phần tử dạng Block (như <div>, <p>, <h2>) và phần tử dạng Inline (như <span>, <a>, <strong>) là gì?',
          options: ['Phần tử Block mặc định chiếm trọn chiều ngang dòng và xuống dòng mới; phần tử Inline chỉ rộng vừa đủ nội dung và nằm cùng dòng', 'Phần tử Inline không thể chứa chữ', 'Phần tử Block không thể đổi màu bằng CSS', 'Không có sự khác biệt'],
          answer: 0, explain: 'Ngoài ra, phần tử Inline thuần (display: inline) không nhận thuộc tính width, height và margin-top/bottom.' },
        { q: 'Để khi người dùng bấm vào dòng chữ "Ghi nhớ đăng nhập" thì ô checkbox bên cạnh cũng tự động được tích chọn, ta viết HTML như thế nào?',
          options: ['Đặt cùng class cho cả hai', 'Bọc <input type="checkbox"> bên trong thẻ <label>, hoặc nối <label for="remember"> với <input id="remember">', 'Dùng thẻ <span> thay cho <label>', 'Bắt buộc phải viết JavaScript'],
          answer: 1, explain: 'Liên kết <label> với <input> mở rộng vùng bấm (rất quan trọng trên điện thoại) và hỗ trợ trợ năng (Accessibility).' },
        { q: 'Trong một nhóm các nút chọn tròn <input type="radio"> (ví dụ chọn giới tính), thuộc tính nào phải GIỐNG NHAU để chỉ chọn được 1 phương án duy nhất?',
          options: ['id', 'value', 'name', 'placeholder'],
          answer: 2, explain: 'Các radio có cùng thuộc tính name tạo thành một nhóm loại trừ nhau; còn id của mỗi thẻ trên trang luôn phải là duy nhất!' },
        { q: 'Thẻ <meta name="viewport" content="width=device-width, initial-scale=1.0"> trong <head> có tác dụng gì?',
          options: ['Tải phông chữ tiếng Việt', 'Báo cho trình duyệt di động hiển thị trang theo đúng chiều rộng màn hình thiết bị thay vì thu nhỏ như màn hình máy tính', 'Tự động dịch trang web', 'Tăng tốc độ mạng'],
          answer: 1, explain: 'Thiếu thẻ meta viewport thì các quy tắc @media (max-width: ...) cho Responsive trên điện thoại sẽ không hoạt động đúng.' },
      ],
      tasks: [
        {
          id: 'fe-semantic-layout', file: 'index.html', title: 'Dựng khung trang Blog chuẩn Semantic HTML5', level: 'Dễ', lessons: ['f1', 'f2', 'f3'],
          brief: 'Xây dựng bộ khung trang bài viết đúng chuẩn ngữ nghĩa HTML5: có <header> chứa <nav> (ít nhất 3 liên kết), <main> chứa <article> (có <h1> và <p>) cùng <aside>, và dưới cùng là <footer>.',
          steps: [
            'Khai báo <!DOCTYPE html> và <html lang="vi">.',
            'Tạo <header> bên trong có <nav> chứa ít nhất 3 thẻ <a href="...">.',
            'Tạo <main> chứa một <article> (có đúng 1 thẻ <h1> và ít nhất 1 thẻ <p>) và một thẻ <aside>.',
            'Tạo <footer> ở cuối trang.',
          ],
          hint: 'Cấu trúc: <header><nav>...</nav></header><main><article><h1>...</h1><p>...</p></article><aside>...</aside></main><footer>...</footer>',
          starter: '<!DOCTYPE html>\n<html lang="vi">\n<head>\n  <meta charset="UTF-8">\n  <title>Blog Front-end</title>\n</head>\n<body>\n  <!-- Dựng khung Semantic HTML5 tại đây -->\n  \n</body>\n</html>\n',
          dom: [
            ['Có <header> chứa thanh điều hướng <nav> với ít nhất 3 liên kết <a>', "document.querySelectorAll('header nav a[href]').length >= 3"],
            ['Có <main> chứa thẻ bài viết <article> và cột phụ <aside>', "!!document.querySelector('main article') && !!document.querySelector('main aside')"],
            ['Bên trong <article> có tiêu đề chính <h1> và đoạn văn <p>', "!!document.querySelector('article h1') && !!document.querySelector('article p') && document.querySelectorAll('h1').length === 1"],
            ['Có chân trang <footer> không rỗng', "!!document.querySelector('footer') && document.querySelector('footer').textContent.trim().length > 0"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Blog Front-end</title>
</head>
<body>
  <header>
    <nav>
      <a href="#home">Trang chủ</a>
      <a href="#articles">Bài viết</a>
      <a href="#contact">Liên hệ</a>
    </nav>
  </header>
  <main>
    <article>
      <h1>Lộ trình học Front-end chuẩn thực tế</h1>
      <p>Nắm vững nền tảng HTML5 ngữ nghĩa trước khi bước sang CSS3 và JavaScript.</p>
    </article>
    <aside>Chuyên mục nổi bật</aside>
  </main>
  <footer>© 2026 Góc học tập Front-end</footer>
</body>
</html>`,
        },
        {
          id: 'fe-checkout-form', file: 'checkout.html', title: 'Form đặt hàng HTML5 với Validation chuẩn', level: 'Vừa', lessons: ['f3'],
          brief: 'Thiết kế <form id="checkout"> gồm ô họ tên (bắt buộc), số điện thoại có pattern 10 chữ số bắt đầu bằng 0, nhóm 2 nút radio chọn phương thức thanh toán cùng name="payment", và nút gửi.',
          steps: [
            'Tạo <form id="checkout">.',
            'Ô họ tên <input type="text" required> và ô điện thoại <input type="tel" pattern="0[0-9]{9}" required>.',
            'Hai nút <input type="radio" name="payment" value="..."> (có 1 nút mặc định checked).',
            'Mọi ô input đều được gắn <label> hợp lệ; có <button type="submit">.',
          ],
          hint: 'Bọc mỗi <input> trong <label>...</label> là cách nhanh nhất để mọi input đều có label!',
          starter: '<!DOCTYPE html>\n<html lang="vi">\n<head><meta charset="UTF-8"><title>Thanh toán</title></head>\n<body>\n  <form id="checkout">\n    \n  </form>\n</body>\n</html>\n',
          dom: [
            ['Có form#checkout và ô điện thoại bắt buộc kèm thuộc tính pattern', "!!document.querySelector('form#checkout input[type=tel][required][pattern]')"],
            ['Có ít nhất 2 nút radio cùng name="payment" và có 1 nút được checked mặc định', "document.querySelectorAll('form#checkout input[type=radio][name=payment]').length >= 2 && !!document.querySelector('form#checkout input[type=radio][name=payment][checked]')"],
            ['Mọi thẻ input trong form đều được gắn với <label>', "[...document.querySelectorAll('form#checkout input')].length >= 4 && [...document.querySelectorAll('form#checkout input')].every(i => i.labels && i.labels.length > 0)"],
            ['Có nút submit gửi đơn hàng', "!!document.querySelector('form#checkout button[type=submit], form#checkout button:not([type])')"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><title>Thanh toán</title></head>
<body>
  <form id="checkout">
    <label>Họ và tên <input type="text" name="fullName" required></label>
    <label>Số điện thoại <input type="tel" name="phone" pattern="0[0-9]{9}" required></label>
    <label><input type="radio" name="payment" value="cod" checked> Thanh toán khi nhận hàng</label>
    <label><input type="radio" name="payment" value="bank"> Chuyển khoản ngân hàng</label>
    <button type="submit">Đặt hàng</button>
  </form>
</body>
</html>`,
        },
      ],
    },

    /* ---------------- 02 · CSS3, Flexbox & Responsive ---------------- */
    fm2: {
      quiz: [
        { q: 'Khi đặt box-sizing: border-box cho một phần tử có width: 200px; padding: 20px; border: 2px solid black;, tổng chiều rộng thực tế của phần tử đó trên màn hình là bao nhiêu?',
          options: ['244px', '200px', '220px', '156px'],
          answer: 1, explain: 'Với border-box, kích thước width 200px đã bao gồm cả padding và border bên trong, giúp chia cột cực kỳ chính xác.' },
        { q: 'Để đặt một huy hiệu "Giảm 20%" (position: absolute; top: 8px; right: 8px) nằm gọn ở góc trên bên phải của thẻ sản phẩm .card, ta cần thêm thuộc tính gì cho .card?',
          options: ['position: static', 'position: relative', 'display: inline', 'float: right'],
          answer: 1, explain: 'Phần tử position: absolute sẽ căn toạ độ theo tổ tiên gần nhất có position khác static (thường dùng position: relative).' },
        { q: 'Trong danh sách dưới đây, bộ chọn (Selector) CSS nào có độ ưu tiên (Specificity) CAO NHẤT?',
          options: ['div.card p.title', '#main-title', '.header .nav .link:hover', 'header nav ul li a'],
          answer: 1, explain: 'Selector theo ID (#main-title: 1-0-0) luôn thắng mọi tổ hợp chỉ gồm Class/Pseudo-class (0-x-0) và Tag (0-0-y).' },
        { q: 'Trên một Flex Container (display: flex; flex-direction: row), cặp thuộc tính nào căn các phần tử con ra GIỮA theo cả chiều ngang lẫn chiều dọc?',
          options: ['justify-content: center; align-items: center;', 'text-align: center; vertical-align: middle;', 'align-content: space-between; float: center;', 'margin: 0; padding: auto;'],
          answer: 0, explain: 'Với trục chính nằm ngang (row), justify-content căn ngang và align-items căn dọc.' },
        { q: 'Đơn vị rem trong CSS được tính dựa theo kích thước font-size của phần tử nào?',
          options: ['Phần tử cha trực tiếp', 'Phần tử gốc <html> (Root EM)', 'Chiều rộng màn hình viewport', 'Thẻ <body>'],
          answer: 1, explain: 'rem = Root EM, luôn tỉ lệ theo font-size của <html> (mặc định 16px), giúp đồng bộ tỷ lệ chữ và khoảng cách toàn trang.' },
      ],
      tasks: [
        {
          id: 'fe-flexbox-navbar', file: 'navbar.html', title: 'Thanh điều hướng Flexbox & Biến CSS', level: 'Dễ', lessons: ['f4', 'f5', 'f6'],
          brief: 'Viết CSS tạo biến --brand trên :root, áp dụng box-sizing: border-box, và dàn thanh .navbar bằng Flexbox (display: flex, căn giữa theo trục dọc align-items: center, đẩy logo và cụm menu .nav-links sang hai đầu bằng justify-content: space-between).',
          steps: [
            'Khai báo biến màu --brand (ví dụ #2563eb) trong :root.',
            'Đặt * { box-sizing: border-box; }.',
            'Cho .navbar dùng display: flex; justify-content: space-between; align-items: center;',
            'Cho .nav-links dùng display: flex; và khoảng cách gap >= 12px; màu chữ .logo dùng var(--brand).',
          ],
          hint: '.logo { color: var(--brand); } và .nav-links { display: flex; gap: 16px; }',
          starter: `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  /* Viết CSS của bạn tại đây (mở tab Trình duyệt để xem trực tiếp!) */

</style>
</head>
<body>
  <header class="navbar">
    <a class="logo" href="#">28TechShop</a>
    <nav class="nav-links">
      <a href="#">Sản phẩm</a>
      <a href="#">Khuyến mãi</a>
      <a href="#">Liên hệ</a>
    </nav>
  </header>
</body>
</html>
`,
          dom: [
            ['Đã khai báo biến --brand trên :root và áp dụng box-sizing: border-box', "getComputedStyle(document.documentElement).getPropertyValue('--brand').trim().length > 0 && getComputedStyle(document.querySelector('.navbar')).boxSizing === 'border-box'"],
            ['.navbar dùng Flexbox căn hai đầu (space-between) và căn giữa dọc (center)', "(() => { const s = getComputedStyle(document.querySelector('.navbar')); return s.display === 'flex' && s.justifyContent === 'space-between' && s.alignItems === 'center'; })()"],
            ['.nav-links dùng display: flex với khoảng cách gap ≥ 12px', "(() => { const s = getComputedStyle(document.querySelector('.nav-links')); return s.display === 'flex' && parseFloat(s.columnGap || s.gap) >= 12; })()"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  :root { --brand: #2563eb; }
  * { box-sizing: border-box; }
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 24px;
    border-bottom: 1px solid #e5e7eb;
    font-family: system-ui, sans-serif;
  }
  .logo { color: var(--brand); font-weight: 700; text-decoration: none; font-size: 1.2rem; }
  .nav-links { display: flex; gap: 20px; }
  .nav-links a { color: #374151; text-decoration: none; }
</style>
</head>
<body>
  <header class="navbar">
    <a class="logo" href="#">28TechShop</a>
    <nav class="nav-links">
      <a href="#">Sản phẩm</a>
      <a href="#">Khuyến mãi</a>
      <a href="#">Liên hệ</a>
    </nav>
  </header>
</body>
</html>`,
        },
        {
          id: 'fe-card-badge', file: 'card.html', title: 'Thẻ sản phẩm với Huy hiệu góc (Position Relative/Absolute)', level: 'Vừa', lessons: ['f4', 'f7', 'f8'],
          brief: 'Định kiểu cho thẻ .product-card (position: relative, bo góc border-radius >= 8px, ẩn tràn overflow: hidden) và đặt huy hiệu .badge nổi ở góc trên bên phải bằng position: absolute.',
          steps: [
            'Đặt .product-card có position: relative; border-radius: 12px; overflow: hidden;',
            'Đặt .badge có position: absolute; top và right không âm (ví dụ top: 10px; right: 10px).',
          ],
          hint: 'Kiểm tra tab Trình duyệt để thấy huy hiệu -25% nằm gọn góc phải trên của thẻ sản phẩm.',
          starter: `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  /* Định kiểu cho .product-card và .badge */

</style>
</head>
<body>
  <article class="product-card">
    <span class="badge">-25%</span>
    <h3>Bàn phím cơ không dây</h3>
    <p>1.890.000đ</p>
  </article>
</body>
</html>
`,
          dom: [
            ['.product-card có position: relative, bo góc ≥ 8px và overflow: hidden', "(() => { const s = getComputedStyle(document.querySelector('.product-card')); return s.position === 'relative' && parseFloat(s.borderTopLeftRadius) >= 8 && s.overflow === 'hidden'; })()"],
            ['.badge được định vị position: absolute ở góc trên bên phải', "(() => { const s = getComputedStyle(document.querySelector('.badge')); return s.position === 'absolute' && !Number.isNaN(parseFloat(s.top)) && !Number.isNaN(parseFloat(s.right)); })()"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  .product-card {
    position: relative;
    width: 260px;
    padding: 24px 18px 18px;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    overflow: hidden;
    font-family: system-ui, sans-serif;
  }
  .badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background: #ef4444;
    color: #fff;
    padding: 3px 8px;
    border-radius: 99px;
    font-size: 12px;
    font-weight: 700;
  }
</style>
</head>
<body>
  <article class="product-card">
    <span class="badge">-25%</span>
    <h3>Bàn phím cơ không dây</h3>
    <p>1.890.000đ</p>
  </article>
</body>
</html>`,
        },
      ],
    },

    /* ---------------- 03 · Bootstrap & Git ---------------- */
    fm3: {
      quiz: [
        { q: 'Hệ thống lưới (Grid System) mặc định của Bootstrap chia một hàng (.row) thành bao nhiêu cột đơn vị?',
          options: ['10 cột', '12 cột', '16 cột', '24 cột'],
          answer: 1, explain: '12 chia hết cho 1, 2, 3, 4, 6 nên cực kỳ thuận tiện để chia bố cục 1, 2, 3, 4 hoặc 6 phần bằng nhau.' },
        { q: 'Trong Bootstrap 5, một cột có class "col-12 col-md-6 col-lg-3" sẽ hiển thị bao nhiêu sản phẩm trên 1 hàng ở màn hình Desktop lớn (≥ 992px)?',
          options: ['1 sản phẩm / hàng', '2 sản phẩm / hàng', '3 sản phẩm / hàng', '4 sản phẩm / hàng'],
          answer: 3, explain: 'Ở màn hình lg (≥ 992px), mỗi cột chiếm 3/12 chiều rộng → 12 / 3 = 4 sản phẩm trên một hàng (Mobile 1, Tablet md 2).' },
        { q: 'Thay đổi lớn nhất của Bootstrap 5 so với Bootstrap 4 về mặt phụ thuộc thư viện JavaScript là gì?',
          options: ['Loại bỏ hoàn toàn sự phụ thuộc vào jQuery, chuyển sang Vanilla JavaScript thuần', 'Bắt buộc cài đặt ReactJS', 'Không còn hỗ trợ Modal và Carousel', 'Chỉ chạy được trên trình duyệt Safari'],
          answer: 0, explain: 'Bootstrap 5 viết lại toàn bộ plugin JS bằng JavaScript thuần giúp giảm dung lượng tải trang đáng kể.' },
        { q: 'Trong Bootstrap 5, bộ class tiện ích (Utilities) nào tạo một khối Flexbox căn giữa hai chiều và có khoảng cách trong (padding) mức 3?',
          options: ['d-flex justify-content-center align-items-center p-3', 'flex-box center-all pad-3', 'display-flex align-middle m-3', 'grid-center p-3'],
          answer: 0, explain: 'd-flex bật Flexbox, justify-content-center + align-items-center căn giữa hai trục, p-3 đặt padding 1rem.' },
        { q: 'Khi làm nhóm với Git, trước khi bắt đầu code một tính năng mới (ví dụ thanh tìm kiếm), quy trình nào giúp tránh làm hỏng nhánh main?',
          options: ['Code trực tiếp và force push lên main', 'Kéo code mới nhất ở main (git pull), tạo nhánh riêng (git checkout -b feat/search), commit xong mới tạo Pull Request để gộp', 'Xoá thư mục .git đi làm lại', 'Gửi file qua Zalo rồi gộp bằng tay'],
          answer: 1, explain: 'Mỗi tính năng phát triển trên một feature branch độc lập giúp dễ review code và không làm gãy bản chạy chính.' },
      ],
      tasks: [
        {
          id: 'fe-bootstrap-grid', file: 'grid.html', title: 'Chia lưới Responsive chuẩn Bootstrap 5', level: 'Dễ', lessons: ['f9', 'f10', 'f13'],
          brief: 'Sử dụng đúng cấu trúc class của Bootstrap 5: tạo .container chứa .row với 4 cột sản phẩm thích ứng theo nguyên tắc Mobile 1 cột (col-12), Tablet 2 cột (col-md-6) và Desktop 4 cột (col-lg-3). Mỗi cột chứa một khối .card có .card-body.',
          steps: [
            'Tạo khối bao ngoài <div class="container"> và bên trong là <div class="row">.',
            'Tạo đúng 4 cột con, mỗi cột có đủ 3 class: col-12 col-md-6 col-lg-3.',
            'Bên trong mỗi cột đặt một <div class="card"> có <div class="card-body">.',
          ],
          hint: '<div class="col-12 col-md-6 col-lg-3"><div class="card"><div class="card-body">...</div></div></div>',
          starter: '<!DOCTYPE html>\n<html lang="vi">\n<head><meta charset="UTF-8"><title>Bootstrap Grid</title></head>\n<body>\n  <!-- Dựng cấu trúc .container > .row > 4 cột sản phẩm -->\n  \n</body>\n</html>\n',
          dom: [
            ['Có cấu trúc chuẩn .container > .row của Bootstrap', "!!document.querySelector('.container > .row')"],
            ['Có đúng 4 cột mang đủ class Responsive: col-12, col-md-6 và col-lg-3', "document.querySelectorAll('.container > .row > .col-12.col-md-6.col-lg-3').length === 4"],
            ['Mỗi cột chứa một thành phần .card > .card-body', "document.querySelectorAll('.col-12.col-md-6.col-lg-3 > .card > .card-body').length === 4"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><title>Bootstrap Grid</title></head>
<body>
  <div class="container">
    <div class="row">
      <div class="col-12 col-md-6 col-lg-3"><div class="card"><div class="card-body">Sản phẩm 1</div></div></div>
      <div class="col-12 col-md-6 col-lg-3"><div class="card"><div class="card-body">Sản phẩm 2</div></div></div>
      <div class="col-12 col-md-6 col-lg-3"><div class="card"><div class="card-body">Sản phẩm 3</div></div></div>
      <div class="col-12 col-md-6 col-lg-3"><div class="card"><div class="card-body">Sản phẩm 4</div></div></div>
    </div>
  </div>
</body>
</html>`,
        },
        {
          id: 'fe-project-mini-deploy', file: 'deploy-checklist.sh', title: 'Đóng gói & Deploy Project Mini lên Vercel / GitHub Pages', level: 'Vừa', lessons: ['f11', 'f14', 'f15'],
          brief: 'Thực hành quy trình đưa giao diện tĩnh bạn đã cắt lên GitHub và triển khai thành đường link online thực tế.',
          steps: [
            'Kiểm tra giao diện ở 3 mốc màn hình trong Chrome DevTools (375px Mobile, 768px Tablet, 1280px Desktop) không bị vỡ tràn ngang.',
            'Khởi tạo Git, tạo commit gọn gàng và push mã nguồn lên GitHub repository.',
            'Kết nối repository với Vercel hoặc Cloudflare Pages / GitHub Pages để nhận đường link HTTPS công khai.',
          ],
          hint: 'Mẹo kiểm tra tràn ngang trên mobile: mở DevTools gõ document.documentElement.scrollWidth > window.innerWidth.',
          starter: '# Ghi lại link GitHub và link Deploy sản phẩm của bạn tại đây\n',
          solution: `git init -b main
git add .
git commit -m "Hoàn thiện giao diện Responsive Project Mini"
git remote add origin https://github.com/ten-ban/project-mini.git
git push -u origin main
# Sau đó vào vercel.com -> Add New Project -> Import repo -> Deploy`,
        },
      ],
    },

    /* ---------------- 04 · JavaScript Cơ bản & DOM ---------------- */
    fm4: {
      quiz: [
        { q: 'Khác biệt quan trọng giữa Arrow Function (() => {}) và hàm thông thường (function() {}) liên quan đến từ khoá this là gì?',
          options: ['Arrow Function không có this riêng mà kế thừa this từ phạm vi bao ngoài nơi nó được định nghĩa (Lexical this)', 'Arrow Function không thể nhận tham số', 'Arrow Function luôn trỏ this tới thẻ <body>', 'Không có sự khác biệt'],
          answer: 0, explain: 'Vì vậy khi gắn sự kiện el.addEventListener("click", function() { ... }), this là el; còn dùng arrow function thì this lấy từ phạm vi bên ngoài.' },
        { q: 'Khi xử lý sự kiện submit của thẻ <form> bằng JavaScript để tự kiểm tra dữ liệu hoặc gọi API không tải lại trang, ta cần gọi lệnh nào đầu tiên?',
          options: ['event.stopPropagation()', 'event.preventDefault()', 'window.close()', 'document.clear()'],
          answer: 1, explain: 'event.preventDefault() chặn hành vi mặc định tải lại trang của trình duyệt khi gửi form.' },
        { q: 'Phương thức document.querySelectorAll(".item") trả về kiểu dữ liệu gì?',
          options: ['Một NodeList tĩnh (có forEach, có thể chuyển sang Array bằng [...list] để dùng map/filter)', 'Chỉ 1 phần tử đầu tiên', 'Một chuỗi JSON', 'Một số nguyên'],
          answer: 0, explain: 'querySelector trả về phần tử đầu tiên (hoặc null); querySelectorAll trả về NodeList chứa tất cả phần tử khớp selector.' },
        { q: 'Vì sao khi chèn văn bản thuần do người dùng nhập vào phần tử DOM, ta nên ưu tiên el.textContent = input thay vì el.innerHTML = input?',
          options: ['Vì textContent vừa nhanh hơn vừa tự coi chuỗi là văn bản thuần, ngăn chặn chèn mã độc XSS (<img onerror=...>)', 'Vì innerHTML không hiển thị được tiếng Việt', 'Vì textContent tự đổi màu chữ', 'Vì innerHTML đã bị xoá khỏi trình duyệt'],
          answer: 0, explain: 'Gán dữ liệu chưa lọc vào innerHTML mở toang cửa cho lỗi bảo mật Cross-Site Scripting (XSS).' },
        { q: 'Để huỷ một bộ đếm lặp định kỳ được tạo bởi const id = setInterval(fn, 1000), ta gọi hàm nào?',
          options: ['stopInterval(id)', 'clearInterval(id)', 'clearTimeout(0)', 'delete id'],
          answer: 1, explain: 'Luôn lưu ID trả về của setInterval/setTimeout để dọn dẹp bằng clearInterval/clearTimeout khi không còn cần tới.' },
      ],
      tasks: [
        {
          id: 'fe-js-cart-calc', file: 'cart_summary.js', title: 'Xử lý dữ liệu Giỏ hàng bằng Array Methods ES6', level: 'Dễ', lessons: ['f16', 'f17', 'f18'],
          brief: 'Viết hàm summarizeCart(items) nhận mảng sản phẩm [{ name, price, qty, selected }]. Chỉ tính các món có selected === true, trả về object { count, subtotal, shipping, total } với: count là tổng số lượng (qty) các món được chọn; subtotal là tổng tiền hàng; nếu count === 0 hoặc subtotal >= 500000 thì shipping = 0, ngược lại shipping = 30000; total = subtotal + shipping.',
          steps: [
            'Lọc các phần tử có item.selected === true.',
            'Tính count = tổng qty và subtotal = tổng price * qty.',
            'Tính phí ship theo điều kiện miễn phí từ 500.000đ (hoặc giỏ rỗng).',
            'Trả về { count, subtotal, shipping, total }.',
          ],
          hint: 'const chosen = items.filter(x => x.selected);',
          starter: 'function summarizeCart(items) {\n  \n}\n',
          tests: [
            ["summarizeCart([{ name: 'Áo', price: 200000, qty: 2, selected: true }, { name: 'Mũ', price: 150000, qty: 1, selected: false }])", { count: 2, subtotal: 400000, shipping: 30000, total: 430000 }],
            ["summarizeCart([{ name: 'Giày', price: 600000, qty: 1, selected: true }])", { count: 1, subtotal: 600000, shipping: 0, total: 600000 }],
            ['summarizeCart([])', { count: 0, subtotal: 0, shipping: 0, total: 0 }],
          ],
          solution: `function summarizeCart(items) {
  const chosen = items.filter(i => i.selected);
  const count = chosen.reduce((s, i) => s + i.qty, 0);
  const subtotal = chosen.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = count === 0 || subtotal >= 500000 ? 0 : 30000;
  return { count, subtotal, shipping, total: subtotal + shipping };
}`,
        },
        {
          id: 'fe-dom-filter', file: 'todo_dom.html', title: 'Tương tác DOM & Sự kiện: Bộ đếm và Thêm công việc', level: 'Vừa', lessons: ['f20', 'f21'],
          brief: 'Viết script gắn sự kiện click cho nút #addBtn: đọc giá trị đã cắt khoảng trắng (trim) từ #todoInput; nếu không rỗng thì tạo thẻ <li> mới có textContent bằng nội dung đó thêm vào #todoList, xoá rỗng #todoInput và cập nhật #count hiển thị đúng tổng số thẻ <li> hiện có.',
          steps: [
            'Lắng nghe sự kiện click trên #addBtn.',
            'Lấy const val = input.value.trim(); nếu rỗng thì bỏ qua.',
            'Tạo document.createElement("li"), gán li.textContent = val và list.appendChild(li).',
            'Đặt input.value = "" và cập nhật countEl.textContent = String(list.children.length).',
          ],
          hint: 'Dùng createElement("li") và textContent để vừa chuẩn DOM vừa an toàn XSS.',
          starter: `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><title>Todo DOM</title></head>
<body>
  <input id="todoInput" placeholder="Nhập việc cần làm..." />
  <button id="addBtn" type="button">Thêm</button>
  <p>Tổng số việc: <strong id="count">0</strong></p>
  <ul id="todoList"></ul>

  <script>
    // Viết code xử lý DOM Events tại đây

  </script>
</body>
</html>
`,
          dom: [
            ['Thêm công việc mới vào #todoList, tự xoá trắng ô nhập và tăng #count', "(() => { const inp = document.getElementById('todoInput'), btn = document.getElementById('addBtn'), ul = document.getElementById('todoList'), c = document.getElementById('count'); inp.value = '  Học DOM Events  '; btn.click(); return ul.children.length === 1 && ul.children[0].textContent === 'Học DOM Events' && inp.value === '' && c.textContent.trim() === '1'; })()"],
            ['Không thêm thẻ <li> rỗng khi ô nhập chỉ chứa khoảng trắng', "(() => { const inp = document.getElementById('todoInput'), btn = document.getElementById('addBtn'), ul = document.getElementById('todoList'); const before = ul.children.length; inp.value = '   '; btn.click(); return ul.children.length === before; })()"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><title>Todo DOM</title></head>
<body>
  <input id="todoInput" placeholder="Nhập việc cần làm..." />
  <button id="addBtn" type="button">Thêm</button>
  <p>Tổng số việc: <strong id="count">0</strong></p>
  <ul id="todoList"></ul>

  <script>
    const input = document.getElementById('todoInput');
    const btn = document.getElementById('addBtn');
    const list = document.getElementById('todoList');
    const count = document.getElementById('count');

    btn.addEventListener('click', () => {
      const text = input.value.trim();
      if (!text) return;
      const li = document.createElement('li');
      li.textContent = text;
      list.appendChild(li);
      input.value = '';
      count.textContent = String(list.children.length);
    });
  </script>
</body>
</html>`,
        },
      ],
    },

    /* ---------------- 05 · JavaScript Nâng cao ---------------- */
    fm5: {
      quiz: [
        { q: 'Khi gọi const res = await fetch("/api/products"), tại sao ta vẫn phải viết thêm const data = await res.json()?',
          options: ['Vì fetch() hoàn tất ngay khi nhận được HTTP Headers; việc đọc và giải mã toàn bộ luồng body JSON cũng là một tiến trình bất đồng bộ trả về Promise', 'Vì fetch() trả về chuỗi XML', 'Không cần await ở res.json()', 'Vì fetch() tự động lưu vào localStorage'],
          answer: 0, explain: 'Ngoài ra, fetch() KHÔNG tự ném lỗi khi gặp HTTP 404/500 — ta cần kiểm tra if (!res.ok) throw new Error(...)!' },
        { q: 'Khi lưu một mảng/object vào localStorage, tại sao bắt buộc phải dùng JSON.stringify(data) và khi đọc ra phải dùng JSON.parse(...)?',
          options: ['Vì localStorage chỉ lưu được giá trị dạng CHUỖI (String); nếu lưu thẳng object sẽ bị biến thành "[object Object]"', 'Để nén dung lượng còn 1 byte', 'Để mã hoá mật khẩu', 'Vì trình duyệt chặn lưu mảng'],
          answer: 0, explain: 'Luôn bọc JSON.parse trong try/catch để tránh sập trang khi dữ liệu trong localStorage bị hỏng.' },
        { q: 'Closure (Bao đóng) trong JavaScript là hiện tượng gì?',
          options: ['Một hàm ghi nhớ và tiếp tục truy cập được các biến thuộc phạm vi hàm cha ngay cả sau khi hàm cha đã thực thi xong', 'Tự động đóng tab trình duyệt khi hết bộ nhớ', 'Khoá cứng mọi thuộc tính của Object', 'Chuyển đổi biến let thành var'],
          answer: 0, explain: 'Closure là nền tảng cho hàm tạo bộ đếm riêng tư, kỹ thuật Debounce/Throttle, Memoization và chính các Hooks trong React.' },
        { q: 'Truy cập một biến khai báo bằng let hoặc const TRƯỚC dòng khai báo của nó trong cùng một block sẽ dẫn tới kết quả gì?',
          options: ['Nhận giá trị undefined như var', 'Ném lỗi ReferenceError do biến đang nằm trong Temporal Dead Zone (TDZ)', 'Nhận giá trị null', 'Nhận giá trị 0'],
          answer: 1, explain: 'let và const không cho phép truy cập trước dòng khởi tạo (TDZ), giúp bắt lỗi logic sớm hơn rất nhiều so với var.' },
        { q: 'Sự khác nhau giữa Promise.all([p1, p2]) và việc gọi tuần tự await p1; await p2; khi p1, p2 độc lập nhau là gì?',
          options: ['Promise.all kích hoạt chạy song song cả hai và chỉ tốn thời gian bằng tác vụ lâu nhất, thay vì cộng dồn thời gian của cả hai', 'Promise.all chạy chậm gấp đôi', 'Promise.all không dùng được với async/await', 'Không khác nhau'],
          answer: 0, explain: 'Tránh lỗi Waterfall (chờ tuần tự không cần thiết) là quy tắc tối ưu hiệu năng hàng đầu của Front-end.' },
      ],
      tasks: [
        {
          id: 'fe-closure-counter', file: 'closure.js', title: 'Closure: Tạo bộ quản lý State đóng gói riêng tư', level: 'Dễ', lessons: ['f22', 'f24'],
          brief: 'Viết hàm createCounter(initial = 0) ứng dụng Closure ẩn biến count bên trong và trả về object có 3 phương thức: inc(step = 1) cộng thêm step và trả về giá trị mới; dec(step = 1) trừ đi step và trả về giá trị mới; reset() đưa về initial và trả về initial.',
          steps: [
            'Khai báo biến cục bộ let count = initial bên trong createCounter.',
            'Trả về object gồm 3 hàm inc, dec, reset thao tác trên biến count đó.',
          ],
          hint: 'Nhờ Closure, bên ngoài không thể sửa trực tiếp biến count mà bắt buộc phải đi qua inc/dec/reset.',
          starter: 'function createCounter(initial = 0) {\n  \n}\n',
          tests: [
            ['(() => { const c = createCounter(10); return [c.inc(), c.inc(4), c.dec(3), c.reset(), c.inc(2)]; })()', [11, 15, 12, 10, 12]],
            ['(() => { const a = createCounter(0), b = createCounter(100); a.inc(5); return [a.inc(0), b.inc(0)]; })()', [5, 100]],
          ],
          solution: `function createCounter(initial = 0) {
  let count = initial;
  return {
    inc(step = 1) { count += step; return count; },
    dec(step = 1) { count -= step; return count; },
    reset() { count = initial; return count; },
  };
}`,
        },
        {
          id: 'fe-async-enrich', file: 'async_orders.js', title: 'Async/Await & Promise.all: Ghép dữ liệu đơn hàng song song', level: 'Vừa', lessons: ['f23'],
          brief: 'Viết hàm async loadUserOrders(userId, api) gọi song song api.getUser(userId) và api.getOrders(userId) bằng Promise.all. Trả về object { userName: user.name, paidTotal } trong đó paidTotal là tổng trường amount của các đơn có status === "paid". Nếu api ném lỗi bất kỳ, bắt lỗi và trả về null.',
          steps: [
            'Bọc trong khối try / catch (trả về null trong catch).',
            'Dùng const [user, orders] = await Promise.all([api.getUser(userId), api.getOrders(userId)]).',
            'Tính tổng amount của các đơn status === "paid" và trả về { userName: user.name, paidTotal }.',
          ],
          hint: 'Promise.all giúp thời gian tải giảm một nửa so với gọi hai lệnh await nối tiếp nhau!',
          starter: 'async function loadUserOrders(userId, api) {\n  \n}\n',
          tests: [
            ["loadUserOrders(7, { getUser: async id => ({ id, name: 'Hùng' }), getOrders: async () => [{ status: 'paid', amount: 120 }, { status: 'pending', amount: 90 }, { status: 'paid', amount: 80 }] })", { userName: 'Hùng', paidTotal: 200 }],
            ["loadUserOrders(1, { getUser: async () => { throw new Error('Network'); }, getOrders: async () => [] })", null],
          ],
          solution: `async function loadUserOrders(userId, api) {
  try {
    const [user, orders] = await Promise.all([
      api.getUser(userId),
      api.getOrders(userId),
    ]);
    const paidTotal = orders
      .filter(o => o.status === 'paid')
      .reduce((sum, o) => sum + o.amount, 0);
    return { userName: user.name, paidTotal };
  } catch {
    return null;
  }
}`,
        },
      ],
    },

    /* ---------------- 06 · NPM, BEM & SASS/SCSS ---------------- */
    fm6: {
      quiz: [
        { q: 'Theo quy chuẩn đặt tên class BEM (Block – Element – Modifier), tên class nào dưới đây là ĐÚNG cho nút bấm ở trạng thái bị vô hiệu hoá bên trong khối thẻ sản phẩm product-card?',
          options: ['product-card__button--disabled', 'product-card--button__disabled', 'productCard.button.disabled', 'product-card__title__button--disabled'],
          answer: 0, explain: 'Block nối với Element bằng 2 gạch dưới (__), và nối với Modifier (biến thể trạng thái/kiểu dáng) bằng 2 gạch ngang (--). Không lồng nhiều tầng __A__B!' },
        { q: 'Trong SASS/SCSS, ký hiệu & bên trong một khối lồng nhau (ví dụ .btn { &:hover { ... } &--primary { ... } }) đại diện cho điều gì?',
          options: ['Tham chiếu trực tiếp tới bộ chọn cha (.btn), biên dịch thành .btn:hover và .btn--primary', 'Phép toán AND logic', 'Biến toàn cục', 'Chú thích ẩn'],
          answer: 0, explain: 'Toán tử & giúp kết hợp cực kỳ ăn ý giữa SCSS Nesting và quy ước BEM (&__title, &--active).' },
        { q: 'Khi chia nhỏ mã SCSS thành các file partial có dấu gạch dưới ở đầu (như _variables.scss, _mixins.scss), dấu gạch dưới _ báo cho trình biên dịch SASS điều gì?',
          options: ['Không biên dịch file đó thành một file .css riêng lẻ (nó chỉ dùng để được @use / @import vào file chính)', 'File đó đã bị xoá', 'Biến bên trong là hằng số', 'Chỉ áp dụng cho điện thoại'],
          answer: 0, explain: 'Nhờ đó hàng chục file _partial.scss chỉ gộp lại biên dịch ra một file style.css duy nhất.' },
        { q: 'Trong file package.json, sự khác biệt giữa "dependencies" và "devDependencies" là gì?',
          options: ['dependencies là thư viện cần khi ứng dụng chạy thực tế (như react, antd); devDependencies chỉ là công cụ lúc phát triển/biên dịch (như sass, vite, eslint)', 'devDependencies chạy nhanh hơn', 'dependencies không được tải khi chạy npm install', 'Không khác nhau'],
          answer: 0, explain: 'Phân tách rõ giúp quản lý gói sạch sẽ và giảm kích thước khi đóng gói môi trường thực thi.' },
        { q: 'Tính năng @mixin và @include trong SCSS giải quyết vấn đề gì tốt nhất?',
          options: ['Đóng gói một nhóm thuộc tính CSS có thể nhận tham số truyền vào để tái sử dụng ở nhiều nơi mà không lặp lại code', 'Tự động gọi REST API', 'Thay thế hoàn toàn JavaScript', 'Tối ưu hoá hình ảnh PNG'],
          answer: 0, explain: 'Ví dụ @mixin flex-center($gap: 0) { display: flex; align-items: center; justify-content: center; gap: $gap; }.' },
      ],
      tasks: [
        {
          id: 'fe-bem-component', file: 'bem_card.html', title: 'Xây dựng Component Thông báo đúng chuẩn BEM', level: 'Dễ', lessons: ['f25', 'f27'],
          brief: 'Viết HTML + CSS xây dựng khối thông báo tuân thủ nghiêm ngặt quy tắc BEM với Block là .alert, biến thể thành công .alert--success, cùng 3 Element con: .alert__icon, .alert__content (chứa .alert__title và .alert__desc) và nút đóng .alert__close.',
          steps: [
            'Tạo phần tử gốc có cả 2 class: class="alert alert--success".',
            'Bên trong đặt các Element đúng chuẩn 2 dấu gạch dưới: .alert__icon, .alert__title, .alert__desc, .alert__close.',
            'Viết CSS cho .alert hiển thị dạng Flexbox (display: flex) và .alert--success có đường viền hoặc màu nền riêng biệt.',
          ],
          hint: 'Không đặt tên lồng 3 cấp kiểu alert__content__title — trong BEM mọi Element đều gắn trực tiếp vào tên Block (alert__title)!',
          starter: `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  /* Định kiểu theo chuẩn BEM cho .alert, .alert--success, .alert__title... */

</style>
</head>
<body>
  <!-- Tạo markup chuẩn BEM tại đây -->

</body>
</html>
`,
          dom: [
            ['Phần tử gốc mang Block + Modifier: class="alert alert--success" và dùng display: flex', "(() => { const el = document.querySelector('.alert.alert--success'); return !!el && getComputedStyle(el).display === 'flex'; })()"],
            ['Có đủ các Element chuẩn BEM: .alert__icon, .alert__title, .alert__desc, .alert__close', "['.alert__icon', '.alert__title', '.alert__desc', '.alert__close'].every(s => !!document.querySelector('.alert ' + s))"],
            ['Không vi phạm lỗi BEM lồng nhiều tầng gạch dưới (như a__b__c)', "![...document.querySelectorAll('*')].some(el => [...el.classList].some(c => /__.*__/.test(c)))"],
          ],
          solution: `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  .alert {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px 16px;
    border-radius: 10px;
    border: 1px solid #d1fae5;
    font-family: system-ui, sans-serif;
  }
  .alert--success { background: #ecfdf5; color: #065f46; }
  .alert__content { flex: 1; }
  .alert__title { display: block; font-weight: 700; margin-bottom: 2px; }
  .alert__desc { margin: 0; font-size: 14px; }
  .alert__close { background: none; border: 0; cursor: pointer; font-weight: 700; }
</style>
</head>
<body>
  <div class="alert alert--success">
    <span class="alert__icon">✓</span>
    <div class="alert__content">
      <strong class="alert__title">Lưu thành công</strong>
      <p class="alert__desc">Cấu trúc class BEM rất sạch và dễ bảo trì.</p>
    </div>
    <button class="alert__close" type="button">×</button>
  </div>
</body>
</html>`,
        },
        {
          id: 'fe-bem-helper', file: 'bem_helper.js', title: 'Viết hàm tiện ích sinh chuỗi Class BEM cho Component', level: 'Vừa', lessons: ['f25', 'f26'],
          brief: 'Trong các dự án JS/React lớn, người ta thường viết hàm bem(block, element, modifiers) để ghép class tự động. Hãy viết hàm bem(block, element = "", modifiers = {}) tạo chuỗi class: base là block (hoặc `${block}__${element}` nếu có element); với mỗi cặp [modKey, modVal] trong modifiers: nếu modVal === true thì thêm `${base}--${modKey}`, nếu modVal là chuỗi/số khác rỗng thì thêm `${base}--${modKey}-${modVal}` (bỏ qua false/null/undefined/"").',
          steps: [
            'Tính base = element ? `${block}__${element}` : block.',
            'Khởi tạo mảng classes = [base].',
            'Duyệt Object.entries(modifiers) và đẩy các biến thể hợp lệ vào mảng.',
            'Trả về classes.join(" ").',
          ],
          hint: 'Kiểm tra if (val === true) ... else if (val !== false && val != null && val !== "") ...',
          starter: 'function bem(block, element = "", modifiers = {}) {\n  \n}\n',
          tests: [
            ["bem('btn', '', { primary: true, disabled: false, size: 'lg' })", 'btn btn--primary btn--size-lg'],
            ["bem('card', 'badge', { hot: true, hidden: null })", 'card__badge card__badge--hot'],
            ["bem('nav', 'item')", 'nav__item'],
          ],
          solution: `function bem(block, element = '', modifiers = {}) {
  const base = element ? \`\${block}__\${element}\` : block;
  const out = [base];
  for (const [k, v] of Object.entries(modifiers || {})) {
    if (v === true) out.push(\`\${base}--\${k}\`);
    else if (v !== false && v != null && v !== '') out.push(\`\${base}--\${k}-\${v}\`);
  }
  return out.join(' ');
}`,
        },
      ],
    },

    /* ---------------- 07 · ReactJS & Hooks ---------------- */
    fm7: {
      quiz: [
        { q: 'Khi render một danh sách phần tử bằng Array.map() trong React, tại sao KHÔNG NÊN dùng chỉ số mảng (index) làm prop key khi danh sách có thể thêm, xoá hoặc đảo thứ tự?',
          options: ['Vì React dựa vào key để nhận diện từng phần tử qua các lần render; dùng index khi chèn/xoá đầu danh sách sẽ làm lệch state nội bộ và giảm hiệu năng đối chiếu (Reconciliation)', 'Vì React cấm truyền số vào key', 'Vì dùng index làm trang web không hiển thị CSS', 'Vì index luôn bắt đầu từ 1'],
          answer: 0, explain: 'Luôn ưu tiên dùng định danh duy nhất gắn với dữ liệu (ví dụ item.id) làm key.' },
        { q: 'Trong React, nếu bạn sửa trực tiếp mảng state hiện tại rồi truyền lại cùng tham chiếu đó: state.push(newItem); setState(state); thì điều gì xảy ra?',
          options: ['Giao diện tự động cập nhật bình thường', 'React so sánh tham chiếu Object.is(oldState, newState) thấy vẫn là cùng một mảng nên BỎ QUA không re-render giao diện!', 'Trình duyệt tự động tải lại trang', 'Mảng tự động được sao chép'],
          answer: 1, explain: 'State trong React phải bất biến (Immutable): luôn tạo bản sao mới như setState(prev => [...prev, newItem]).' },
        { q: 'Truyền mảng phụ thuộc rỗng [] vào tham số thứ hai của useEffect(() => { ... }, []) có ý nghĩa gì?',
          options: ['Hàm effect chạy lại sau MỌI lần component re-render', 'Hàm effect chỉ chạy khi component khởi tạo lên màn hình (mount), và hàm cleanup (nếu trả về) chạy khi unmount', 'Hàm effect không bao giờ chạy', 'Tự động huỷ mọi state trong component'],
          answer: 1, explain: 'Nếu bỏ quên mảng [] (không truyền tham số thứ 2), effect sẽ chạy sau mọi lần render — gọi setState bên trong sẽ gây vòng lặp vô hạn!' },
        { q: 'Khác biệt cốt lõi giữa useRef và useState khi lưu trữ một giá trị trong Functional Component là gì?',
          options: ['Thay đổi ref.current KHÔNG kích hoạt component re-render và giá trị được cập nhật đồng bộ ngay lập tức; còn setState kích hoạt re-render giao diện', 'useRef xoá giá trị sau mỗi lần render', 'useRef không thể lưu số hoặc object', 'useState nhanh hơn useRef khi lưu timer ID'],
          answer: 0, explain: 'useRef rất lý tưởng để trỏ tới phần tử DOM (inputRef.current.focus()) hoặc giữ ID của setInterval/setTimeout.' },
        { q: 'Khi nào việc bọc một phép tính vào useMemo(() => compute(list, filter), [list, filter]) thực sự mang lại lợi ích?',
          options: ['Khi phép tính compute tốn nhiều chi phí (lọc/sắp xếp danh sách lớn) hoặc cần giữ ổn định tham chiếu object/array truyền xuống component con đã bọc React.memo', 'Bọc cho mọi phép cộng hai số đơn giản a + b', 'Dùng để gọi API thay cho useEffect', 'Dùng để khai báo CSS'],
          answer: 0, explain: 'Chỉ memo hoá khi phép tính thực sự đáng kể hoặc cần giữ tham chiếu ổn định.' },
      ],
      tasks: [
        {
          id: 'fe-react-immutable-todos', file: 'todoState.js', title: 'Cập nhật State Bất biến (Immutability) chuẩn React useState', level: 'Dễ', lessons: ['f28', 'f30', 'f31'],
          brief: 'Trong React, tuyệt đối không sửa trực tiếp mảng/object state cũ. Hãy viết hàm updateTodos(prevTodos, action) trả về MẢNG MỚI (không làm biến đổi prevTodos gốc!) hỗ trợ 3 loại action: { type: "ADD", id, title } thêm cuối mảng với completed: false; { type: "TOGGLE", id } đảo ngược completed của phần tử khớp id; { type: "REMOVE", id } xoá phần tử khớp id.',
          steps: [
            'Với ADD: trả về [...prevTodos, { id: action.id, title: action.title, completed: false }].',
            'Với TOGGLE: dùng prevTodos.map(t => t.id === action.id ? { ...t, completed: !t.completed } : t).',
            'Với REMOVE: dùng prevTodos.filter(t => t.id !== action.id).',
            'Đảm bảo mảng và object bên trong prevTodos ban đầu không hề bị thay đổi!',
          ],
          hint: 'Luôn tạo object mới { ...t, completed: !t.completed } cho phần tử được sửa.',
          starter: 'function updateTodos(prevTodos, action) {\n  \n}\n',
          tests: [
            ["(() => { const orig = [{ id: 1, title: 'Học JSX', completed: false }]; const next = updateTodos(orig, { type: 'ADD', id: 2, title: 'Học Hooks' }); return [orig.length, next.length, next[1].completed]; })()", [1, 2, false]],
            ["(() => { const orig = Object.freeze([Object.freeze({ id: 1, title: 'A', completed: false }), Object.freeze({ id: 2, title: 'B', completed: true })]); return updateTodos(orig, { type: 'TOGGLE', id: 1 }); })()", [{ id: 1, title: 'A', completed: true }, { id: 2, title: 'B', completed: true }]],
            ["updateTodos([{ id: 1, title: 'A', completed: false }, { id: 2, title: 'B', completed: true }], { type: 'REMOVE', id: 1 })", [{ id: 2, title: 'B', completed: true }]],
          ],
          solution: `function updateTodos(prevTodos, action) {
  switch (action.type) {
    case 'ADD':
      return [...prevTodos, { id: action.id, title: action.title, completed: false }];
    case 'TOGGLE':
      return prevTodos.map(t => (t.id === action.id ? { ...t, completed: !t.completed } : t));
    case 'REMOVE':
      return prevTodos.filter(t => t.id !== action.id);
    default:
      return prevTodos;
  }
}`,
        },
        {
          id: 'fe-react-derived-filter', file: 'useFilteredProducts.js', title: 'Logic lọc, tìm kiếm & sắp xếp cho useMemo trong React', level: 'Vừa', lessons: ['f32', 'f33', 'f34'],
          brief: 'Viết hàm thuần khiết selectProducts(products, { query = "", category = "all", sortBy = "price-asc" }) (không làm thay đổi mảng products gốc!) dùng cho useMemo: lọc theo category (nếu khác "all"), tìm query trong name không phân biệt hoa thường (đã trim), rồi sắp xếp theo "price-asc" (giá tăng), "price-desc" (giá giảm) hoặc "rating-desc" (rating giảm).',
          steps: [
            'Chuẩn hoá q = query.trim().toLowerCase().',
            'Lọc các sản phẩm khớp category và chứa q trong name.toLowerCase().',
            'Sao chép/sắp xếp theo tiêu chí sortBy và trả về mảng kết quả.',
          ],
          hint: 'filter() đã tạo mảng mới nên gọi .sort(...) ngay sau .filter(...) sẽ không làm biến đổi mảng products ban đầu!',
          starter: 'function selectProducts(products, { query = "", category = "all", sortBy = "price-asc" } = {}) {\n  \n}\n',
          tests: [
            ["selectProducts([{id:1,name:'Chuột Pro',category:'gear',price:500,rating:4.5},{id:2,name:'Bàn phím Cơ',category:'gear',price:900,rating:4.9},{id:3,name:'Màn hình 4K',category:'screen',price:5000,rating:4.8}], { category: 'gear', sortBy: 'price-desc' }).map(p => p.id)", [2, 1]],
            ["selectProducts([{id:1,name:'Áo Polo',category:'fashion',price:300,rating:4.2},{id:2,name:'Áo Khoác',category:'fashion',price:700,rating:4.9}], { query: '  áo ', sortBy: 'rating-desc' }).map(p => p.id)", [2, 1]],
          ],
          solution: `function selectProducts(products, { query = '', category = 'all', sortBy = 'price-asc' } = {}) {
  const q = query.trim().toLowerCase();
  return products
    .filter(p =>
      (category === 'all' || p.category === category) &&
      (!q || p.name.toLowerCase().includes(q))
    )
    .sort((a, b) => {
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return a.price - b.price;
    });
}`,
        },
      ],
    },

    /* ---------------- 08 · Redux, React Router & Ant Design ---------------- */
    fm8: {
      quiz: [
        { q: 'Quy tắc bắt buộc đối với một hàm Reducer trong Redux / useReducer là gì?',
          options: ['Phải là hàm thuần khiết (Pure Function): chỉ tính toán state mới dựa trên (state, action), không gọi API bất đồng bộ hay dùng Math.random() trực tiếp bên trong reducer', 'Phải luôn là hàm async trả về Promise', 'Phải gọi trực tiếp localStorage và thao tác DOM', 'Chỉ được phép trả về số nguyên'],
          answer: 0, explain: 'Tính thuần khiết giúp Redux dễ dàng debug (Time-travel debugging) và dự đoán chính xác trạng thái ứng dụng.' },
        { q: 'Trong react-redux, cặp Hooks chuẩn dùng để ĐỌC dữ liệu từ Store và GỬI một Action lên Store là gì?',
          options: ['useState và useEffect', 'useSelector và useDispatch', 'useContext và useRef', 'useParams và useNavigate'],
          answer: 1, explain: 'useSelector(state => state.cart) đăng ký đọc lát cắt dữ liệu cần thiết; const dispatch = useDispatch() gửi action.' },
        { q: 'Trong React Router v6+, thành phần nào được đặt bên trong Component Layout cha để hiển thị nội dung của các Route con (Nested Routes)?',
          options: ['<Children />', '<Outlet />', '<Slot />', '<Portal />'],
          answer: 1, explain: '<Outlet /> đóng vai trò khung giữ chỗ giúp Header/Sidebar của Layout cha giữ nguyên khi chuyển qua lại giữa các trang con.' },
        { q: 'Khi chuyển trang nội bộ trong ứng dụng React Router, tại sao phải dùng <Link to="/cart"> hoặc <NavLink> thay vì thẻ <a href="/cart"> thuần?',
          options: ['Vì <a href="..."> làm trình duyệt tải lại toàn bộ trang từ đầu và mất sạch State trong bộ nhớ (Redux/React state), còn <Link> chuyển trang tức thì bằng History API', 'Vì React không cho phép thẻ <a> xuất hiện', 'Vì <Link> tự động thêm hiệu ứng âm thanh', 'Không có sự khác biệt'],
          answer: 0, explain: 'Duy trì trải nghiệm chuyển trang mượt mà không tải lại (SPA) và bảo toàn Global State là cốt lõi của Client-side Routing.' },
        { q: 'Trong thư viện Ant Design (antd), khi hiển thị bảng dữ liệu <Table dataSource={list} columns={cols} />, thuộc tính nào cần khai báo để mỗi dòng có key duy nhất và không báo cảnh báo vàng trên Console?',
          options: ['rowKey="id" (hoặc mỗi phần tử trong dataSource có trường key)', 'tableId="id"', 'primary="true"', 'uniqueCol="name"'],
          answer: 0, explain: 'Truyền rowKey="id" là thói quen chuẩn mực nhất khi làm việc với bảng Ant Design từ dữ liệu API trả về.' },
      ],
      tasks: [
        {
          id: 'fe-redux-cart-reducer', file: 'cartReducer.js', title: 'Viết Cart Reducer chuẩn Redux cho ứng dụng Thương mại điện tử', level: 'Vừa', lessons: ['f35', 'f36', 'f37'],
          brief: 'Viết hàm thuần khiết cartReducer(state = { items: [] }, action) (bất biến, không sửa state cũ!) xử lý 4 action của giỏ hàng: (1) ADD_ITEM ({ product: { id, name, price }, qty = 1 }): nếu id đã có trong items thì cộng dồn qty, chưa có thì thêm mới { ...product, qty }; (2) SET_QTY ({ id, qty }): nếu qty <= 0 thì xoá món đó khỏi items, ngược lại cập nhật qty; (3) CLEAR_CART: trả về { items: [] }; (4) action lạ: trả về nguyên state.',
          steps: [
            'Kiểm tra từng action.type bằng switch.',
            'Ở ADD_ITEM: kiểm tra state.items.some(i => i.id === product.id) để map tăng qty hoặc nối phần tử mới.',
            'Ở SET_QTY: nếu action.qty <= 0 dùng filter xoá bỏ; ngược lại dùng map cập nhật qty.',
            'Ở CLEAR_CART: trả về { ...state, items: [] }.',
          ],
          hint: 'Thử nghiệm với Object.freeze để chắc chắn bạn không vô tình gán trực tiếp item.qty += ... trên object cũ!',
          starter: 'function cartReducer(state = { items: [] }, action) {\n  \n}\n',
          tests: [
            ["(() => { let s = Object.freeze({ items: [] }); s = cartReducer(s, { type: 'ADD_ITEM', product: { id: 1, name: 'Áo', price: 100 }, qty: 2 }); s = cartReducer(Object.freeze({ items: s.items.map(Object.freeze) }), { type: 'ADD_ITEM', product: { id: 1, name: 'Áo', price: 100 }, qty: 3 }); return s; })()", { items: [{ id: 1, name: 'Áo', price: 100, qty: 5 }] }],
            ["(() => { let s = { items: [{ id: 1, name: 'A', price: 50, qty: 2 }, { id: 2, name: 'B', price: 80, qty: 1 }] }; s = cartReducer(s, { type: 'SET_QTY', id: 1, qty: 0 }); return s; })()", { items: [{ id: 2, name: 'B', price: 80, qty: 1 }] }],
            ["cartReducer({ items: [{ id: 1, name: 'A', price: 50, qty: 2 }] }, { type: 'CLEAR_CART' })", { items: [] }],
          ],
          solution: `function cartReducer(state = { items: [] }, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, qty = 1 } = action;
      const exists = state.items.some(i => i.id === product.id);
      const items = exists
        ? state.items.map(i => (i.id === product.id ? { ...i, qty: i.qty + qty } : i))
        : [...state.items, { ...product, qty }];
      return { ...state, items };
    }
    case 'SET_QTY': {
      const items = action.qty <= 0
        ? state.items.filter(i => i.id !== action.id)
        : state.items.map(i => (i.id === action.id ? { ...i, qty: action.qty } : i));
      return { ...state, items };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
}`,
        },
        {
          id: 'fe-router-matcher', file: 'matchRoute.js', title: 'Giải mã Dynamic Route giống useParams của React Router', level: 'Khó', lessons: ['f38', 'f39', 'f41'],
          brief: 'Để hiểu bản chất cách React Router bóc tách tham số động như "/products/:category/:id", hãy viết hàm matchRoute(pattern, pathname) trả về object params (ví dụ { category: "laptop", id: "42" }) nếu khớp số đoạn và mọi đoạn tĩnh đều trùng nhau; ngược lại trả về null. Nhớ bỏ dấu "/" dư ở hai đầu và giải mã decodeURIComponent cho giá trị param.',
          steps: [
            'Viết hàm tách đường dẫn thành mảng các đoạn: s.replace(/^\\/+|\\/+$/g, "").split("/").filter(Boolean).',
            'Nếu số đoạn của pattern và pathname khác nhau thì trả về null.',
            'Duyệt từng cặp đoạn (patSeg, pathSeg): nếu patSeg bắt đầu bằng ":" thì lưu params[patSeg.slice(1)] = decodeURIComponent(pathSeg); ngược lại nếu patSeg !== pathSeg thì trả về null.',
          ],
          hint: 'Chú ý đường dẫn gốc "/" sau khi tách sẽ ra mảng rỗng [] ở cả hai vế và khớp trả về {}.',
          starter: 'function matchRoute(pattern, pathname) {\n  \n}\n',
          tests: [
            ["matchRoute('/products/:category/:id', '/products/laptop/42')", { category: 'laptop', id: '42' }],
            ["matchRoute('/users/:id/orders', '/users/99/profile')", null],
            ["matchRoute('/search/:keyword', '/search/b%C3%A0n%20ph%C3%ADm/')", { keyword: 'bàn phím' }],
            ["matchRoute('/', '/')", {}],
          ],
          solution: `function matchRoute(pattern, pathname) {
  const split = s => s.replace(/^\\/+|\\/+$/g, '').split('/').filter(Boolean);
  const pSegs = split(pattern);
  const uSegs = split(pathname);
  if (pSegs.length !== uSegs.length) return null;

  const params = {};
  for (let i = 0; i < pSegs.length; i++) {
    if (pSegs[i].startsWith(':')) {
      params[pSegs[i].slice(1)] = decodeURIComponent(uSegs[i]);
    } else if (pSegs[i] !== uSegs[i]) {
      return null;
    }
  }
  return params;
}`,
        },
      ],
    },
  };
})();
