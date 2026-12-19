/* =========================================================
   BÀI TẬP THEO TỪNG CHẶNG
   - quiz:  câu hỏi trắc nghiệm { q, options, answer (chỉ số đáp án đúng), explain }
   - tasks: bài thực hành { id, title, level, lessons, brief, steps, hint, solution }
            Bài có `tests` sẽ được chấm tự động ngay trên trang:
            starter = code khởi đầu, tests = [[biểu thức gọi hàm, kết quả mong đợi], ...]
   ========================================================= */
window.EXERCISES = {
  /* ---------------- 01 · Nhập môn & HTML ---------------- */
  m1: {
    quiz: [
      { q: 'Dòng nào khai báo một tài liệu HTML5?', options: ['<html5>', '<!DOCTYPE html>', '<doctype html5>', '<meta type="html5">'], answer: 1,
        explain: '<!DOCTYPE html> đặt ở dòng đầu tiên, báo cho trình duyệt hiển thị theo chuẩn HTML5.' },
      { q: 'Nội dung hiển thị cho người xem nằm trong thẻ nào?', options: ['<head>', '<body>', '<meta>', '<title>'], answer: 1,
        explain: '<head> chứa thông tin cho trình duyệt (title, meta, link CSS), còn <body> chứa phần người dùng nhìn thấy.' },
      { q: 'Thuộc tính nào của <img> giúp người khiếm thị và SEO hiểu nội dung ảnh?', options: ['title', 'alt', 'name', 'src'], answer: 1,
        explain: 'alt là văn bản thay thế; trình đọc màn hình sẽ đọc nó, và nó hiển thị khi ảnh lỗi.' },
      { q: 'Thẻ nào dùng để tạo một liên kết tới trang khác?', options: ['<link>', '<a>', '<href>', '<nav>'], answer: 1,
        explain: '<a href="..."> tạo liên kết. Thẻ <link> chỉ dùng trong <head> để nhúng tài nguyên như CSS.' },
      { q: 'Một trang nên có bao nhiêu thẻ <h1>?', options: ['Càng nhiều càng tốt cho SEO', 'Thường chỉ 1, là tiêu đề chính của trang', 'Đúng 6 thẻ', 'Không nên dùng'], answer: 1,
        explain: 'Mỗi trang thường có 1 <h1>, các mục con dùng <h2>, <h3>… theo thứ bậc.' },
      { q: 'Để ô nhập bắt buộc phải điền trước khi gửi form, ta thêm thuộc tính nào?', options: ['required', 'validate', 'must', 'checked'], answer: 0,
        explain: 'required yêu cầu trình duyệt kiểm tra ô đó không được để trống.' },
    ],
    tasks: [
      { id: 'html-profile', title: 'Trang giới thiệu bản thân', level: 'Dễ', lessons: [2, 3],
        starter: '<!-- Viết trang HTML hoàn chỉnh của bạn ở đây, bắt đầu từ <!DOCTYPE html> -->\n',
        dom: [
          ['Có khai báo <!DOCTYPE html>', "!!document.doctype && document.doctype.name.toLowerCase() === 'html'"],
          ['Thẻ <html> có lang="vi"', "document.documentElement.lang === 'vi'"],
          ['Có <meta charset> và <title> không rỗng', "!!document.querySelector('meta[charset]') && document.title.trim().length > 0"],
          ['Có đúng 1 thẻ <h1>', "document.querySelectorAll('h1').length === 1"],
          ['Có ảnh và mọi ảnh đều có alt', "document.images.length > 0 && [...document.images].every(i => (i.getAttribute('alt') || '').trim())"],
          ['Có danh sách <ul> ít nhất 2 mục', "[...document.querySelectorAll('ul')].some(u => u.querySelectorAll('li').length >= 2)"],
          ['Có danh sách có thứ tự <ol>', "!!document.querySelector('ol li')"],
          ['Liên kết mở tab mới an toàn (target="_blank" + rel="noopener")', "[...document.querySelectorAll('a[target=_blank]')].some(a => /noopener|noreferrer/.test(a.rel) && a.getAttribute('href'))"],
        ],
        brief: 'Tạo trang index.html giới thiệu về bạn với cấu trúc HTML chuẩn.',
        steps: [
          'Khung chuẩn: <!DOCTYPE html>, <html lang="vi">, <head> có meta charset và <title>.',
          'Một <h1> là tên của bạn, một ảnh đại diện có thuộc tính alt.',
          'Danh sách sở thích bằng <ul>, mục tiêu học tập bằng <ol>.',
          'Liên kết tới GitHub, mở ở tab mới.',
        ],
        hint: 'Mở tab mới bằng target="_blank" và thêm rel="noopener" để an toàn.',
        solution: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Giới thiệu – Hùng</title>
</head>
<body>
  <h1>Nguyễn Hùng</h1>
  <img src="avatar.jpg" alt="Ảnh đại diện của Hùng" width="160">
  <h2>Sở thích</h2>
  <ul>
    <li>Lập trình</li>
    <li>Đọc sách</li>
  </ul>
  <h2>Mục tiêu</h2>
  <ol>
    <li>Thành thạo Node.js</li>
    <li>Hoàn thành 2 dự án</li>
  </ol>
  <a href="https://github.com/ten-cua-ban" target="_blank" rel="noopener">GitHub của tôi</a>
</body>
</html>` },
      { id: 'html-form', title: 'Form đăng ký tài khoản', level: 'Vừa', lessons: [3, 4],
        starter: '<!DOCTYPE html>\n<html lang="vi">\n<head>\n  <meta charset="UTF-8">\n  <title>Đăng ký</title>\n</head>\n<body>\n  <h1>Đăng ký tài khoản</h1>\n  \n</body>\n</html>\n',
        dom: [
          ['Có <form> gửi bằng method="POST"', "(document.querySelector('form') || {}).method === 'post'"],
          ['Ô email dùng type="email" và bắt buộc', "!!document.querySelector('input[type=email][required]')"],
          ['Ô mật khẩu tối thiểu 6 ký tự', "[...document.querySelectorAll('input[type=password]')].some(i => i.minLength >= 6)"],
          ['Có <select> với ít nhất 2 lựa chọn', "document.querySelectorAll('select option').length >= 2"],
          ['Ô tích đồng ý điều khoản là bắt buộc', "!!document.querySelector('input[type=checkbox][required]')"],
          ['Mọi ô nhập đều có <label>', "[...document.querySelectorAll('input:not([type=hidden]):not([type=submit]), select, textarea')].length > 0 && [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]), select, textarea')].every(el => el.labels && el.labels.length > 0)"],
          ['Có nút gửi form', "!!document.querySelector('form button:not([type=button]):not([type=reset]), form input[type=submit]')"],
        ],
        brief: 'Xây form đăng ký có kiểm tra dữ liệu bằng chính HTML.',
        steps: [
          'Các ô: họ tên, email (type="email"), mật khẩu tối thiểu 6 ký tự.',
          'Ô chọn thành phố bằng <select>, ô tích "Đồng ý điều khoản".',
          'Mọi ô đều có <label for="..."> tương ứng với id.',
          'Ô bắt buộc dùng required; có nút gửi.',
        ],
        hint: 'Dùng minlength="6" để giới hạn độ dài mật khẩu.',
        solution: `<form action="/register" method="POST">
  <label for="fullName">Họ tên</label>
  <input id="fullName" name="fullName" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="password">Mật khẩu</label>
  <input id="password" name="password" type="password" minlength="6" required>

  <label for="city">Thành phố</label>
  <select id="city" name="city">
    <option value="hn">Hà Nội</option>
    <option value="hcm">TP. Hồ Chí Minh</option>
  </select>

  <label><input type="checkbox" name="agree" required> Tôi đồng ý điều khoản</label>
  <button type="submit">Đăng ký</button>
</form>` },
      { id: 'html-table', title: 'Bảng thời khoá biểu', level: 'Dễ', lessons: [3],
        starter: '<!DOCTYPE html>\n<html lang="vi">\n<head>\n  <meta charset="UTF-8">\n  <title>Thời khoá biểu</title>\n</head>\n<body>\n  \n</body>\n</html>\n',
        dom: [
          ['Bảng có tiêu đề <caption>', "!!document.querySelector('table caption')"],
          ['Có <thead> chứa các ô tiêu đề <th>', "!!document.querySelector('table thead th')"],
          ['<tbody> có ít nhất 2 hàng', "document.querySelectorAll('table tbody tr').length >= 2"],
          ['Có ít nhất một ô gộp cột bằng colspan', "!!document.querySelector('td[colspan], th[colspan]')"],
        ],
        brief: 'Dùng <table> trình bày lịch học trong tuần.',
        steps: ['Có <thead> chứa các thứ và <tbody> chứa các buổi.', 'Ít nhất một ô gộp cột bằng colspan.', 'Thêm <caption> làm tiêu đề bảng.'],
        hint: 'colspan="2" gộp một ô kéo dài qua 2 cột.',
        solution: `<table border="1">
  <caption>Lịch học tuần này</caption>
  <thead>
    <tr><th>Buổi</th><th>Thứ 2</th><th>Thứ 4</th><th>Thứ 6</th></tr>
  </thead>
  <tbody>
    <tr><td>Tối</td><td>HTML</td><td>Git</td><td>JavaScript</td></tr>
    <tr><td>Cuối tuần</td><td colspan="3">Ôn tập và làm bài tập</td></tr>
  </tbody>
</table>` },
    ],
  },

  /* ---------------- 02 · Git & Triển khai ---------------- */
  m2: {
    quiz: [
      { q: 'Lệnh nào khởi tạo một kho Git mới trong thư mục hiện tại?', options: ['git start', 'git init', 'git create', 'git new'], answer: 1,
        explain: 'git init tạo thư mục ẩn .git để Git bắt đầu theo dõi.' },
      { q: 'Thứ tự đúng để đưa thay đổi lên GitHub?', options: ['commit → add → push', 'add → commit → push', 'push → add → commit', 'add → push → commit'], answer: 1,
        explain: 'add đưa thay đổi vào vùng chuẩn bị (staging), commit lưu thành một phiên bản, push đẩy lên remote.' },
      { q: 'Lệnh nào vừa tạo vừa chuyển sang nhánh mới tên feature?', options: ['git branch -d feature', 'git checkout -b feature', 'git merge feature', 'git push feature'], answer: 1,
        explain: 'git checkout -b feature (hoặc git switch -c feature) tạo nhánh và chuyển sang luôn.' },
      { q: 'File .gitignore dùng để làm gì?', options: ['Xoá file khỏi máy', 'Khai báo file/thư mục Git không theo dõi', 'Ẩn repo khỏi GitHub', 'Lưu mật khẩu Git'], answer: 1,
        explain: 'Thường dùng để bỏ qua node_modules, .env, file build…' },
      { q: 'Lệnh nào lấy code mới nhất từ remote về và gộp vào nhánh hiện tại?', options: ['git pull', 'git push', 'git clone', 'git status'], answer: 0,
        explain: 'git pull = git fetch + git merge.' },
      { q: 'Vì sao không được commit file .env lên GitHub?', options: ['Vì file quá nặng', 'Vì chứa thông tin bí mật như mật khẩu, khoá API', 'Vì Git không đọc được', 'Vì sẽ làm hỏng node_modules'], answer: 1,
        explain: 'Lộ chuỗi kết nối database hay khoá thanh toán là rủi ro bảo mật nghiêm trọng.' },
    ],
    tasks: [
      { id: 'git-first', title: 'Repo đầu tiên trên GitHub', level: 'Dễ', lessons: [4, 5],
        brief: 'Đưa trang giới thiệu bản thân (bài tập chặng 01) lên GitHub.',
        steps: ['Khởi tạo Git trong thư mục dự án.', 'Thêm README.md, commit với thông điệp rõ ràng.', 'Tạo repo trên GitHub, kết nối remote và push.'],
        hint: 'Sau khi tạo repo trống trên GitHub, làm theo các lệnh hiển thị ở mục "…or push an existing repository".',
        solution: `git init
echo "# Trang giới thiệu" > README.md
git add .
git commit -m "Khởi tạo trang giới thiệu"
git branch -M main
git remote add origin https://github.com/ten-cua-ban/gioi-thieu.git
git push -u origin main` },
      { id: 'git-branch', title: 'Làm việc với nhánh & xung đột', level: 'Vừa', lessons: [5, 6],
        brief: 'Tập quy trình tính năng trên nhánh riêng và xử lý conflict.',
        steps: [
          'Tạo nhánh feature/footer, thêm footer vào trang, commit.',
          'Quay về main, sửa đúng dòng đó theo cách khác, commit.',
          'Merge feature/footer vào main, xử lý xung đột, commit kết quả.',
          'Xoá nhánh đã merge.',
        ],
        hint: 'Git đánh dấu xung đột bằng <<<<<<<, ======= và >>>>>>>. Giữ phần đúng, xoá các dấu đó rồi add + commit.',
        solution: `git checkout -b feature/footer
# ...sửa index.html
git commit -am "Thêm footer"
git checkout main
# ...sửa cùng dòng
git commit -am "Sửa footer trên main"
git merge feature/footer      # báo CONFLICT
# mở file, chỉnh sửa, xoá dấu xung đột
git add index.html
git commit -m "Gộp nhánh footer"
git branch -d feature/footer` },
      { id: 'git-render', title: 'Deploy trang tĩnh lên Render', level: 'Vừa', lessons: [6],
        brief: 'Đưa website lên Internet để có đường link chia sẻ.',
        steps: ['Đảm bảo repo đã có index.html ở thư mục gốc.', 'Trên Render chọn New → Static Site, kết nối repo.', 'Publish directory để "." rồi deploy; push commit mới để thấy tự cập nhật.'],
        hint: 'Static Site không cần Build Command với trang HTML thuần.',
        solution: `1. Đăng nhập render.com bằng GitHub.
2. New + → Static Site → chọn repo.
3. Build Command: (để trống)   Publish directory: .
4. Create Static Site → chờ deploy → nhận link *.onrender.com
5. Sửa code → git push → Render tự deploy lại.` },
    ],
  },

  /* ---------------- 03 · JavaScript nền tảng ---------------- */
  m3: {
    quiz: [
      { q: 'Kết quả của typeof null là gì?', options: ['"null"', '"object"', '"undefined"', '"number"'], answer: 1,
        explain: 'Đây là một "lỗi lịch sử" của JavaScript: typeof null trả về "object".' },
      { q: '1 + "2" cho kết quả gì?', options: ['3', '"12"', 'NaN', 'Báo lỗi'], answer: 1,
        explain: 'Khi một vế là chuỗi, toán tử + sẽ nối chuỗi.' },
      { q: 'Khác biệt giữa == và ===?', options: ['Không khác nhau', '=== so sánh cả giá trị lẫn kiểu dữ liệu', '== nhanh hơn nên luôn dùng', '=== chỉ dùng cho số'], answer: 1,
        explain: '0 == "0" là true nhưng 0 === "0" là false. Nên ưu tiên ===.' },
      { q: 'Phương thức nào trả về mảng mới chỉ gồm các phần tử thoả điều kiện?', options: ['map', 'filter', 'forEach', 'find'], answer: 1,
        explain: 'filter giữ phần tử khi callback trả về true; find chỉ trả về phần tử đầu tiên.' },
      { q: 'const khác let ở điểm nào?', options: ['Biến const không thể gán lại', 'const chạy nhanh hơn', 'const chỉ dùng cho số', 'Không khác'], answer: 0,
        explain: 'Không gán lại được, nhưng nội dung object/mảng khai báo bằng const vẫn thay đổi được.' },
      { q: 'Từ khoá await dùng được ở đâu?', options: ['Mọi hàm', 'Trong hàm async (hoặc top-level của module)', 'Chỉ trong vòng lặp for', 'Chỉ trong setTimeout'], answer: 1,
        explain: 'await tạm dừng hàm async cho đến khi Promise hoàn thành.' },
      { q: 'Regex /^\\d{10}$/ khớp với chuỗi nào?', options: ['Có ít nhất 10 chữ số', 'Gồm đúng 10 chữ số', '10 ký tự bất kỳ', 'Số lớn hơn 10'], answer: 1,
        explain: '^ và $ neo đầu và cuối chuỗi, \\d{10} là đúng 10 chữ số.' },
    ],
    tasks: [
      { id: 'js-sum', title: 'Tính tổng mảng', level: 'Dễ', lessons: [7, 9],
        brief: 'Viết hàm sum(arr) trả về tổng các số trong mảng. Mảng rỗng trả về 0.',
        steps: ['Duyệt mảng bằng for…of hoặc reduce.', 'Nhớ giá trị khởi tạo là 0.'],
        hint: 'arr.reduce((tong, x) => tong + x, 0)',
        starter: 'function sum(arr) {\n  // Viết code của bạn ở đây\n}\n',
        tests: [['sum([1, 2, 3])', 6], ['sum([])', 0], ['sum([-1, 5, 10])', 14]],
        solution: 'function sum(arr) {\n  return arr.reduce((tong, x) => tong + x, 0);\n}' },
      { id: 'js-count', title: 'Đếm số lần xuất hiện của từ', level: 'Vừa', lessons: [9, 10],
        brief: 'Viết countWords(str) trả về object { từ: số lần }. Không phân biệt hoa thường, bỏ khoảng trắng thừa.',
        steps: ['Chuyển chuỗi về chữ thường, tách theo khoảng trắng.', 'Bỏ các phần tử rỗng.', 'Dùng object để đếm.'],
        hint: "str.toLowerCase().split(/\\s+/).filter(Boolean)",
        starter: 'function countWords(str) {\n  \n}\n',
        tests: [["countWords('a b a')", { a: 2, b: 1 }], ["countWords('Hi hi  HI')", { hi: 3 }], ["countWords('   ')", {}]],
        solution: "function countWords(str) {\n  const result = {};\n  for (const w of str.toLowerCase().split(/\\s+/).filter(Boolean)) {\n    result[w] = (result[w] || 0) + 1;\n  }\n  return result;\n}" },
      { id: 'js-products', title: 'Lọc & sắp xếp sản phẩm', level: 'Vừa', lessons: [9, 10, 11],
        brief: 'Viết cheapInStock(products, maxPrice) trả về mảng tên sản phẩm còn hàng (stock > 0), giá ≤ maxPrice, sắp xếp giá tăng dần.',
        steps: ['filter theo 2 điều kiện.', 'sort theo price tăng dần.', 'map lấy name.'],
        hint: 'Chuỗi filter → sort → map. Gọi sort trên mảng đã filter để không làm thay đổi mảng gốc.',
        starter: 'function cheapInStock(products, maxPrice) {\n  \n}\n',
        tests: [
          ["cheapInStock([{name:'A',price:300,stock:2},{name:'B',price:100,stock:0},{name:'C',price:200,stock:5},{name:'D',price:900,stock:1}], 500)", ['C', 'A']],
          ['cheapInStock([], 100)', []],
        ],
        solution: 'function cheapInStock(products, maxPrice) {\n  return products\n    .filter(p => p.stock > 0 && p.price <= maxPrice)\n    .sort((a, b) => a.price - b.price)\n    .map(p => p.name);\n}' },
      { id: 'js-async', title: 'Tổng giá bằng async/await', level: 'Khó', lessons: [12, 13],
        brief: 'Viết async getTotal(ids, fetchPrice): fetchPrice(id) trả về Promise giá tiền. Trả về tổng giá của tất cả id, gọi song song.',
        steps: ['Map mỗi id thành một Promise.', 'Dùng Promise.all để chờ tất cả.', 'Cộng kết quả.'],
        hint: 'const prices = await Promise.all(ids.map(fetchPrice));',
        starter: 'async function getTotal(ids, fetchPrice) {\n  \n}\n',
        tests: [['getTotal([1, 2, 3], async id => id * 10)', 60], ['getTotal([], async () => 1)', 0]],
        solution: 'async function getTotal(ids, fetchPrice) {\n  const prices = await Promise.all(ids.map(fetchPrice));\n  return prices.reduce((a, b) => a + b, 0);\n}' },
      { id: 'js-phone', title: 'Kiểm tra số điện thoại bằng Regex', level: 'Dễ', lessons: [14],
        brief: 'Viết isPhoneVN(s): true nếu s gồm đúng 10 chữ số và bắt đầu bằng 0.',
        steps: ['Dùng ^ và $ để khớp toàn bộ chuỗi.', 'Dùng regex.test(s).'],
        hint: '/^0\\d{9}$/',
        starter: 'function isPhoneVN(s) {\n  \n}\n',
        tests: [["isPhoneVN('0912345678')", true], ["isPhoneVN('912345678')", false], ["isPhoneVN('09123456789')", false], ["isPhoneVN('09a2345678')", false]],
        solution: 'function isPhoneVN(s) {\n  return /^0\\d{9}$/.test(s);\n}' },
      { id: 'js-slug', title: 'Tạo slug tiếng Việt', level: 'Khó', lessons: [14],
        brief: 'Viết slugify(str) biến tiêu đề thành đường dẫn: chữ thường, bỏ dấu (đ → d), chỉ giữ a-z, 0-9, các từ nối bằng một dấu "-". Rất hữu ích cho Project 1 (slug của tour).',
        steps: ['Bỏ dấu: normalize("NFD") rồi xoá các ký tự dấu \\u0300-\\u036f.', 'Đổi đ thành d.', 'Xoá ký tự không phải chữ, số, khoảng trắng.', 'Gộp khoảng trắng thành "-" và cắt hai đầu.'],
        hint: "str.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')",
        starter: 'function slugify(str) {\n  \n}\n',
        tests: [["slugify('Xin Chào Việt Nam')", 'xin-chao-viet-nam'], ["slugify('  Tour   Đà Lạt 3N2Đ ')", 'tour-da-lat-3n2d'], ["slugify('Node.js & MongoDB')", 'nodejs-mongodb']],
        solution: "function slugify(str) {\n  return str\n    .normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')\n    .replace(/đ/gi, 'd')\n    .toLowerCase()\n    .replace(/[^a-z0-9\\s]/g, '')\n    .trim()\n    .replace(/\\s+/g, '-');\n}" },
    ],
  },

  /* ---------------- 04 · Công cụ & Template Engine ---------------- */
  m4: {
    quiz: [
      { q: 'Lệnh Yarn nào cài thêm thư viện express vào dự án?', options: ['yarn install express', 'yarn add express', 'yarn get express', 'yarn new express'], answer: 1,
        explain: 'yarn add <tên> cài và ghi vào dependencies trong package.json.' },
      { q: 'Thư viện chỉ dùng khi phát triển (như nodemon) nên cài bằng lệnh nào?', options: ['yarn add nodemon', 'yarn add -D nodemon', 'yarn global nodemon', 'yarn dev nodemon'], answer: 1,
        explain: '-D (--dev) ghi vào devDependencies, không cần khi chạy production.' },
      { q: 'Pug thể hiện quan hệ cha – con giữa các thẻ bằng gì?', options: ['Dấu ngoặc nhọn', 'Thụt lề (indent)', 'Thẻ đóng', 'Dấu chấm phẩy'], answer: 1,
        explain: 'Pug dựa vào thụt lề; thụt sai là lỗi cấu trúc, nên chọn cố định 2 dấu cách.' },
      { q: 'Cú pháp nào in giá trị biến title trong Pug?', options: ['{{ title }}', '#{title} hoặc h1= title', '<%= title %>', '@title'], answer: 1,
        explain: '#{} dùng chèn giữa văn bản, còn = gán toàn bộ nội dung thẻ. Cả hai đều tự escape HTML.' },
      { q: 'extends và block trong Pug dùng để làm gì?', options: ['Khai báo biến', 'Kế thừa layout chung cho nhiều trang', 'Tạo vòng lặp', 'Import CSS'], answer: 1,
        explain: 'Trang con extends layout và ghi đè các block (vd: block main).' },
      { q: 'Thư mục nào không nên commit lên Git?', options: ['views', 'controllers', 'node_modules', 'public'], answer: 2,
        explain: 'node_modules rất nặng và có thể cài lại bằng yarn install.' },
    ],
    tasks: [
      { id: 'pug-init', title: 'Khởi tạo dự án Express + Pug', level: 'Dễ', lessons: [15],
        brief: 'Dựng khung dự án chạy được với Pug làm view engine.',
        steps: ['yarn init -y, cài express và pug, cài nodemon dạng dev.', 'Thêm script "start": "nodemon index.js".', 'Route "/" render views/home.pug với biến title.'],
        hint: "app.set('views', './views') và app.set('view engine', 'pug')",
        solution: `// index.js
const express = require('express');
const app = express();
const port = 3000;

app.set('views', './views');
app.set('view engine', 'pug');

app.get('/', (req, res) => {
  res.render('home', { title: 'Trang chủ' });
});

app.listen(port, () => console.log('Chạy tại http://localhost:' + port));

// views/home.pug
doctype html
html
  head
    title= title
  body
    h1 Xin chào #{title}` },
      { id: 'pug-layout', title: 'Layout dùng chung & mixin', level: 'Vừa', lessons: [16],
        brief: 'Tách header/footer thành layout để mọi trang dùng chung.',
        steps: ['Tạo views/layouts/default.pug có block main.', 'Tạo partials header.pug, footer.pug và include vào layout.', 'Hai trang home, about đều extends layout.', 'Viết mixin card(title, desc) và dùng lại nhiều lần.'],
        hint: 'Trong trang con: extends ../layouts/default rồi block main ở cột đầu tiên.',
        solution: `//- layouts/default.pug
doctype html
html
  head
    title= pageTitle
  body
    include ../partials/header
    main
      block main
    include ../partials/footer

//- mixins/card.pug
mixin card(title, desc)
  .card
    h3= title
    p= desc

//- pages/home.pug
extends ../layouts/default
include ../mixins/card
block main
  +card('Tour Đà Lạt', '3 ngày 2 đêm')
  +card('Tour Phú Quốc', '4 ngày 3 đêm')` },
      { id: 'pug-each', title: 'Hiển thị danh sách bằng each', level: 'Dễ', lessons: [16],
        brief: 'Truyền mảng tours từ route vào view và hiển thị.',
        steps: ['Route truyền mảng tours (tên, giá).', 'Dùng each để in danh sách.', 'Nếu mảng rỗng, hiển thị "Chưa có tour nào".'],
        hint: 'Pug hỗ trợ each … else để xử lý mảng rỗng.',
        solution: `//- route: res.render('tours', { tours: [{ name: 'Hạ Long', price: 2500000 }] })
ul
  each tour in tours
    li #{tour.name} – #{tour.price.toLocaleString('vi-VN')}đ
  else
    li Chưa có tour nào` },
    ],
  },

  /* ---------------- 05 · Project 1 · Nền móng ---------------- */
  m5: {
    quiz: [
      { q: 'Trong mô hình MVC, phần nào nhận request, gọi Model và chọn View để trả về?', options: ['Model', 'View', 'Controller', 'Database'], answer: 2,
        explain: 'Controller điều phối: đọc request, gọi Model lấy dữ liệu, render View.' },
      { q: 'Thư viện dotenv dùng để làm gì?', options: ['Mã hoá mật khẩu', 'Đọc biến từ file .env vào process.env', 'Kết nối MongoDB', 'Render giao diện'], answer: 1,
        explain: "Gọi require('dotenv').config() thật sớm, trước khi dùng process.env." },
      { q: 'Mongoose Schema dùng để làm gì?', options: ['Định nghĩa cấu trúc và kiểu dữ liệu của document', 'Tạo server', 'Định tuyến URL', 'Gửi email'], answer: 0,
        explain: 'Schema mô tả các trường, kiểu, giá trị mặc định; Model được tạo từ Schema.' },
      { q: 'Phục vụ file tĩnh (CSS, JS, ảnh) trong Express bằng cách nào?', options: ["app.use(express.static('public'))", "app.get('/public')", 'app.static()', 'res.sendStatic()'], answer: 0,
        explain: 'Mọi file trong public/ sẽ truy cập được trực tiếp qua URL.' },
      { q: 'MongoDB lưu dữ liệu dưới dạng nào?', options: ['Bảng và hàng như SQL', 'Document giống JSON (BSON) trong collection', 'File XML', 'Chỉ key – value'], answer: 1,
        explain: 'Mỗi document là một object, gom vào collection (tương đương bảng).' },
    ],
    tasks: [
      { id: 'p1-mvc', title: 'Dựng cấu trúc MVC', level: 'Vừa', lessons: [17, 18],
        brief: 'Tổ chức dự án thành routes / controllers / models / views cho trang danh sách tour.',
        steps: ['models/tour.model.js định nghĩa schema Tour (name, price, status).', 'controllers/tour.controller.js có hàm list lấy tour và render.', "routes/tour.route.js nối GET / với controller, gắn vào app ở '/tours'."],
        hint: 'Route chỉ định tuyến, không viết logic. Logic nằm ở controller.',
        solution: `// models/tour.model.js
const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String,
  price: Number,
  status: { type: String, default: 'active' },
}, { timestamps: true });
module.exports = mongoose.model('Tour', schema, 'tours');

// controllers/tour.controller.js
const Tour = require('../models/tour.model');
module.exports.list = async (req, res) => {
  const tours = await Tour.find({ status: 'active' });
  res.render('pages/tour-list', { pageTitle: 'Danh sách tour', tours });
};

// routes/tour.route.js
const router = require('express').Router();
const controller = require('../controllers/tour.controller');
router.get('/', controller.list);
module.exports = router;

// index.js
app.use('/tours', require('./routes/tour.route'));` },
      { id: 'p1-db', title: 'Kết nối MongoDB an toàn', level: 'Dễ', lessons: [18],
        brief: 'Kết nối database bằng chuỗi lưu trong .env.',
        steps: ['Tạo .env chứa DATABASE=…; thêm .env vào .gitignore.', 'config/database.js có hàm connect dùng try/catch.', 'Gọi connect trong index.js.'],
        hint: 'Tạo thêm file .env.example (không chứa giá trị thật) để người khác biết cần những biến nào.',
        solution: `// .env
DATABASE=mongodb+srv://user:pass@cluster/ten-db
PORT=3000

// config/database.js
const mongoose = require('mongoose');
module.exports.connect = async () => {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log('Kết nối DB thành công');
  } catch (error) {
    console.log('Kết nối DB thất bại', error);
  }
};

// index.js
require('dotenv').config();
require('./config/database').connect();` },
      { id: 'p1-fe', title: 'Ghép giao diện tĩnh sang Pug', level: 'Vừa', lessons: [19, 20],
        brief: 'Chuyển bộ HTML/CSS có sẵn thành view Pug dùng layout chung.',
        steps: ['Copy css/js/ảnh vào public/assets.', 'Chuyển HTML sang Pug (có thể dùng công cụ html-to-pug), tách header/footer thành partials.', 'Sửa mọi đường dẫn tài nguyên thành /assets/…', 'Kiểm tra từng trang không lỗi 404 trong tab Network.'],
        hint: 'Đường dẫn tuyệt đối bắt đầu bằng "/" để trang con như /tours/abc vẫn tải đúng CSS.',
        solution: `public/
  assets/css/style.css
  assets/images/...
views/
  layouts/default.pug   → link(rel="stylesheet" href="/assets/css/style.css")
  partials/header.pug
  partials/footer.pug
  pages/home.pug        → extends ../layouts/default` },
    ],
  },

  /* ---------------- 06 · Project 1 · Xác thực ---------------- */
  m6: {
    quiz: [
      { q: 'Vì sao phải hash mật khẩu trước khi lưu?', options: ['Để mật khẩu ngắn hơn', 'Nếu database bị lộ, kẻ tấn công không đọc được mật khẩu gốc', 'Để đăng nhập nhanh hơn', 'Vì MongoDB bắt buộc'], answer: 1,
        explain: 'bcrypt là hàm băm một chiều có salt, rất chậm để dò ngược.' },
      { q: 'Khi đăng nhập, kiểm tra mật khẩu với bcrypt như thế nào?', options: ['Hash lại rồi so sánh bằng ==', 'bcrypt.compare(matKhauNhap, hashTrongDB)', 'Giải mã hash rồi so sánh', 'So sánh độ dài'], answer: 1,
        explain: 'Mỗi lần hash có salt ngẫu nhiên nên phải dùng compare, không so sánh chuỗi trực tiếp.' },
      { q: 'Một JWT gồm mấy phần?', options: ['2', '3: header.payload.signature', '4', '1'], answer: 1,
        explain: 'Chữ ký (signature) đảm bảo payload không bị sửa nếu không có khoá bí mật.' },
      { q: 'Thông tin nào KHÔNG được đặt trong payload của JWT?', options: ['id người dùng', 'Mật khẩu', 'Thời gian hết hạn', 'Email'], answer: 1,
        explain: 'Payload chỉ mã hoá base64, ai cũng đọc được.' },
      { q: 'Cookie chứa token nên bật cờ nào để JavaScript không đọc được (chống XSS)?', options: ['secure', 'httpOnly', 'sameSite=None', 'maxAge'], answer: 1,
        explain: 'httpOnly ẩn cookie khỏi document.cookie. Ngoài ra nên dùng secure khi chạy HTTPS.' },
      { q: 'Quy trình quên mật khẩu an toàn là gì?', options: ['Gửi mật khẩu cũ qua email', 'Gửi mã OTP/link có hạn dùng, xác minh xong mới cho đặt mật khẩu mới', 'Cho đổi luôn không cần xác minh', 'Hiện mật khẩu lên màn hình'], answer: 1,
        explain: 'OTP nên ngẫu nhiên, có hạn (vd 5 phút) và chỉ dùng một lần.' },
    ],
    tasks: [
      { id: 'auth-strong', title: 'Kiểm tra độ mạnh mật khẩu', level: 'Dễ', lessons: [21],
        brief: 'Viết isStrongPassword(pw): true khi dài ≥ 8 ký tự, có chữ hoa, chữ thường, chữ số và ký tự đặc biệt.',
        steps: ['Kiểm tra độ dài.', 'Mỗi điều kiện dùng một regex riêng cho dễ đọc.'],
        hint: '/[A-Z]/, /[a-z]/, /\\d/, /[^A-Za-z0-9]/',
        starter: 'function isStrongPassword(pw) {\n  \n}\n',
        tests: [["isStrongPassword('Abc@1234')", true], ["isStrongPassword('abc@1234')", false], ["isStrongPassword('Abc12345')", false], ["isStrongPassword('A@1b')", false]],
        solution: 'function isStrongPassword(pw) {\n  return pw.length >= 8\n    && /[A-Z]/.test(pw)\n    && /[a-z]/.test(pw)\n    && /\\d/.test(pw)\n    && /[^A-Za-z0-9]/.test(pw);\n}' },
      { id: 'auth-register', title: 'API đăng ký với bcrypt', level: 'Vừa', lessons: [21],
        brief: 'Xử lý POST /register: kiểm tra email trùng, hash mật khẩu, lưu tài khoản.',
        steps: ['Tìm email đã tồn tại thì trả lỗi.', 'Hash mật khẩu với salt rounds = 10.', 'Lưu tài khoản (mặc định trạng thái chờ duyệt nếu cần).'],
        hint: "const hash = await bcrypt.hash(password, 10);",
        solution: `const bcrypt = require('bcryptjs');
const Account = require('../models/account.model');

module.exports.registerPost = async (req, res) => {
  const { fullName, email, password } = req.body;

  const existed = await Account.findOne({ email });
  if (existed) {
    return res.json({ code: 'error', message: 'Email đã tồn tại!' });
  }

  const hash = await bcrypt.hash(password, 10);
  await Account.create({ fullName, email, password: hash, status: 'initial' });

  res.json({ code: 'success', message: 'Đăng ký thành công!' });
};` },
      { id: 'auth-jwt', title: 'Đăng nhập JWT & middleware bảo vệ', level: 'Khó', lessons: [22],
        brief: 'Đăng nhập trả JWT trong cookie httpOnly; middleware chặn trang admin nếu chưa đăng nhập.',
        steps: ['So khớp mật khẩu bằng bcrypt.compare.', 'Ký token có expiresIn, đặt cookie httpOnly.', 'Middleware verify token, gắn req.account, sai thì chuyển về trang đăng nhập.', 'Đăng xuất bằng clearCookie.'],
        hint: 'Dùng try/catch quanh jwt.verify vì token hết hạn hoặc bị sửa sẽ ném lỗi.',
        solution: `const jwt = require('jsonwebtoken');

// controller
module.exports.loginPost = async (req, res) => {
  const { email, password } = req.body;
  const account = await Account.findOne({ email });
  if (!account || !(await bcrypt.compare(password, account.password))) {
    return res.json({ code: 'error', message: 'Email hoặc mật khẩu không đúng!' });
  }
  const token = jwt.sign({ id: account.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.cookie('token', token, { httpOnly: true, sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 });
  res.json({ code: 'success' });
};

module.exports.logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/admin/account/login');
};

// middleware
module.exports.verifyToken = async (req, res, next) => {
  try {
    const { id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    const account = await Account.findById(id).select('-password');
    if (!account) throw new Error();
    req.account = account;
    res.locals.account = account;
    next();
  } catch {
    res.clearCookie('token');
    res.redirect('/admin/account/login');
  }
};` },
      { id: 'auth-otp', title: 'Quên mật khẩu bằng OTP', level: 'Khó', lessons: [23, 24],
        brief: 'Gửi OTP 6 số qua email, OTP tự hết hạn sau 5 phút.',
        steps: ['Tạo OTP ngẫu nhiên 6 chữ số.', 'Lưu vào collection có trường expireAt và TTL index để MongoDB tự xoá.', 'Gửi email bằng nodemailer.', 'Xác minh OTP rồi cho đặt mật khẩu mới (hash lại).'],
        hint: "Trong schema: expireAt: { type: Date, expires: 0 } → document bị xoá đúng thời điểm expireAt.",
        solution: `// models/forgot-password.model.js
const schema = new mongoose.Schema({
  email: String,
  otp: String,
  expireAt: { type: Date, expires: 0 },
});

// controller
const crypto = require('crypto');
module.exports.forgotPost = async (req, res) => {
  const { email } = req.body;
  if (!(await Account.findOne({ email }))) return res.json({ code: 'error', message: 'Email không tồn tại!' });

  const otp = crypto.randomInt(100000, 1000000).toString();
  await ForgotPassword.create({ email, otp, expireAt: Date.now() + 5 * 60 * 1000 });
  await sendMail(email, 'Mã OTP lấy lại mật khẩu', 'Mã của bạn: <b>' + otp + '</b> (hết hạn sau 5 phút)');
  res.json({ code: 'success' });
};` },
    ],
  },

  /* ---------------- 07 · Project 1 · Trang quản trị ---------------- */
  m7: {
    quiz: [
      { q: 'Trang 3, mỗi trang 10 bản ghi. Cần skip bao nhiêu bản ghi?', options: ['10', '20', '30', '3'], answer: 1,
        explain: 'skip = (page - 1) * limit = (3 - 1) * 10 = 20.' },
      { q: 'Tìm kiếm tên tour không phân biệt hoa thường trong Mongoose:', options: ['{ name: keyword }', "{ name: new RegExp(keyword, 'i') }", '{ name: { $eq: keyword } }', '{ name: keyword.toLowerCase() }'], answer: 1,
        explain: 'Cờ i bỏ qua hoa thường. Nên escape ký tự đặc biệt trong keyword trước khi tạo RegExp.' },
      { q: 'URL /admin/tours?status=active, đọc status bằng cách nào?', options: ['req.params.status', 'req.query.status', 'req.body.status', 'req.status'], answer: 1,
        explain: 'Phần sau dấu ? là query string, nằm trong req.query.' },
      { q: 'Danh mục phân cấp (cha – con) thường được lưu thế nào?', options: ['Mỗi danh mục có trường parent trỏ tới id danh mục cha', 'Gom tất cả vào một chuỗi', 'Mỗi cấp một collection', 'Không cần lưu quan hệ'], answer: 0,
        explain: 'Từ danh sách phẳng có parent, ta dựng cây bằng đệ quy khi hiển thị.' },
      { q: 'Kiểm tra quyền ở đâu mới thực sự an toàn?', options: ['Chỉ ẩn nút trên giao diện', 'Ở server (middleware/controller) trước khi xử lý', 'Trong CSS', 'Trong localStorage'], answer: 1,
        explain: 'Ẩn nút chỉ là UX, người dùng vẫn gửi request trực tiếp được.' },
      { q: 'Xoá mềm (soft delete) là gì?', options: ['Xoá hẳn document', 'Đánh dấu deleted: true thay vì xoá thật', 'Xoá bằng tay trong Compass', 'Xoá cache'], answer: 1,
        explain: 'Giúp khôi phục được và giữ lịch sử, các truy vấn nhớ lọc deleted: false.' },
    ],
    tasks: [
      { id: 'adm-paginate', title: 'Hàm tính phân trang', level: 'Dễ', lessons: [29],
        brief: 'Viết paginate(totalItems, page, limit) trả về { totalPages, page, skip }. totalPages tối thiểu là 1; page ngoài khoảng thì đưa về trong [1, totalPages].',
        steps: ['totalPages = Math.max(1, Math.ceil(totalItems / limit)).', 'Kẹp page vào khoảng hợp lệ.', 'skip = (page - 1) * limit.'],
        hint: 'Math.min(Math.max(page, 1), totalPages)',
        starter: 'function paginate(totalItems, page, limit) {\n  \n}\n',
        tests: [
          ['paginate(45, 1, 10)', { totalPages: 5, page: 1, skip: 0 }],
          ['paginate(45, 5, 10)', { totalPages: 5, page: 5, skip: 40 }],
          ['paginate(45, 9, 10)', { totalPages: 5, page: 5, skip: 40 }],
          ['paginate(0, 1, 10)', { totalPages: 1, page: 1, skip: 0 }],
          ['paginate(45, 0, 10)', { totalPages: 5, page: 1, skip: 0 }],
        ],
        solution: 'function paginate(totalItems, page, limit) {\n  const totalPages = Math.max(1, Math.ceil(totalItems / limit));\n  page = Math.min(Math.max(page, 1), totalPages);\n  return { totalPages, page, skip: (page - 1) * limit };\n}' },
      { id: 'adm-tree', title: 'Dựng cây danh mục', level: 'Khó', lessons: [25],
        brief: 'Viết buildTree(list, parent = "") nhận mảng phẳng { id, name, parent } và trả về cây dạng [{ name, children: [...] }], giữ nguyên thứ tự.',
        steps: ['Lọc các phần tử có parent bằng tham số parent.', 'Với mỗi phần tử, gọi đệ quy buildTree(list, item.id) để lấy children.'],
        hint: 'list.filter(i => i.parent === parent).map(i => ({ name: i.name, children: buildTree(list, i.id) }))',
        starter: "function buildTree(list, parent = '') {\n  \n}\n",
        tests: [
          ["buildTree([{id:'1',name:'Trong nước',parent:''},{id:'2',name:'Miền Bắc',parent:'1'},{id:'3',name:'Nước ngoài',parent:''},{id:'4',name:'Hà Giang',parent:'2'}])",
            [{ name: 'Trong nước', children: [{ name: 'Miền Bắc', children: [{ name: 'Hà Giang', children: [] }] }] }, { name: 'Nước ngoài', children: [] }]],
          ['buildTree([])', []],
        ],
        solution: "function buildTree(list, parent = '') {\n  return list\n    .filter(item => item.parent === parent)\n    .map(item => ({ name: item.name, children: buildTree(list, item.id) }));\n}" },
      { id: 'adm-filter', title: 'Lọc + tìm kiếm + phân trang trong controller', level: 'Vừa', lessons: [27, 28, 29],
        brief: 'Kết hợp tất cả điều kiện từ query string thành một truy vấn.',
        steps: ['Khởi tạo find = { deleted: false }.', 'Thêm status, createdBy nếu có trong req.query.', 'Keyword: escape ký tự đặc biệt rồi tạo RegExp cờ i.', 'Đếm tổng, tính phân trang, dùng skip/limit; truyền lại query cho view để giữ bộ lọc khi chuyển trang.'],
        hint: "keyword.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') để escape.",
        solution: `module.exports.list = async (req, res) => {
  const find = { deleted: false };
  const { status, createdBy, keyword } = req.query;

  if (status) find.status = status;
  if (createdBy) find.createdBy = createdBy;
  if (keyword) {
    const safe = keyword.replace(/[.*+?^$|()[\\]{}\\\\]/g, '\\\\$&');
    find.name = new RegExp(safe, 'i');
  }

  const limit = 10;
  const total = await Tour.countDocuments(find);
  const { totalPages, page, skip } = paginate(total, parseInt(req.query.page) || 1, limit);

  const tours = await Tour.find(find).sort({ position: 'desc' }).skip(skip).limit(limit);
  res.render('admin/pages/tour-list', { tours, pagination: { totalPages, page }, query: req.query });
};` },
      { id: 'adm-permission', title: 'Middleware phân quyền', level: 'Vừa', lessons: [31, 33],
        brief: 'Chỉ cho phép tài khoản có quyền tương ứng thực hiện hành động.',
        steps: ['Nhóm quyền (role) lưu mảng permissions, vd ["tour-create", "tour-edit"].', 'Viết checkPermission(perm) trả về middleware.', 'Gắn vào route: router.post("/create", checkPermission("tour-create"), controller.createPost).'],
        hint: 'Middleware factory: hàm nhận tham số và trả về (req, res, next) => {…}.',
        solution: `module.exports.checkPermission = (permission) => (req, res, next) => {
  const permissions = res.locals.permissions || []; // nạp ở verifyToken
  if (!permissions.includes(permission)) {
    return res.status(403).json({ code: 'error', message: 'Bạn không có quyền thực hiện!' });
  }
  next();
};` },
    ],
  },

  /* ---------------- 08 · Project 1 · Client & Thanh toán ---------------- */
  m8: {
    quiz: [
      { q: 'Khi khách chưa đăng nhập, giỏ hàng thường được lưu ở đâu?', options: ['localStorage hoặc cookie trên trình duyệt', 'File .env', 'Trong code Pug', 'Không thể lưu'], answer: 0,
        explain: 'Chỉ lưu id tour và số lượng; giá và thông tin luôn lấy lại từ server.' },
      { q: 'Khi tạo đơn hàng, giá tiền phải lấy từ đâu?', options: ['Dữ liệu client gửi lên', 'Tính lại từ database ở server', 'localStorage', 'Tham số trên URL'], answer: 1,
        explain: 'Dữ liệu client có thể bị sửa. Server luôn tính lại giá và kiểm tra tồn kho.' },
      { q: 'Nhận callback/IPN từ ZaloPay hoặc VNPay, việc đầu tiên cần làm là gì?', options: ['Cập nhật đơn thành công ngay', 'Xác minh chữ ký (MAC/checksum) bằng khoá bí mật', 'Gửi email cho khách', 'Xoá giỏ hàng'], answer: 1,
        explain: 'Không xác minh chữ ký thì ai cũng giả mạo được thông báo "đã thanh toán".' },
      { q: 'Số tiền VNĐ nên lưu bằng kiểu nào?', options: ['Số nguyên (đơn vị đồng)', 'Số thực nhiều chữ số thập phân', 'Chuỗi có dấu chấm ngăn cách', 'Boolean'], answer: 0,
        explain: 'Tránh sai số dấu phẩy động; định dạng "1.500.000đ" chỉ làm khi hiển thị.' },
      { q: 'Điều nào đúng khi deploy ứng dụng Node.js?', options: ['Đưa .env lên GitHub cho tiện', 'Khai báo biến môi trường trên nền tảng hosting và dùng process.env.PORT', 'Tắt MongoDB', 'Xoá package.json'], answer: 1,
        explain: 'Nền tảng như Render cấp PORT động qua biến môi trường.' },
    ],
    tasks: [
      { id: 'cl-cart', title: 'Tính tổng tiền giỏ hàng', level: 'Dễ', lessons: [37],
        brief: 'Viết cartTotal(items), mỗi item có { price, quantity, discount? } (discount là % giảm, có thể không có). Trả về tổng tiền đã làm tròn thành số nguyên.',
        steps: ['Giá sau giảm = price * (100 - discount) / 100.', 'Nhân với quantity, cộng dồn.', 'Math.round kết quả cuối.'],
        hint: 'Dùng (item.discount || 0) cho item không có giảm giá.',
        starter: 'function cartTotal(items) {\n  \n}\n',
        tests: [
          ['cartTotal([{ price: 1000000, quantity: 2 }, { price: 500000, quantity: 1, discount: 10 }])', 2450000],
          ['cartTotal([])', 0],
          ['cartTotal([{ price: 99999, quantity: 3, discount: 33 }])', 200998],
        ],
        solution: 'function cartTotal(items) {\n  const total = items.reduce((sum, item) => {\n    const unit = item.price * (100 - (item.discount || 0)) / 100;\n    return sum + unit * item.quantity;\n  }, 0);\n  return Math.round(total);\n}' },
      { id: 'cl-vnd', title: 'Định dạng tiền VNĐ', level: 'Dễ', lessons: [34, 37],
        brief: 'Viết formatVND(n) trả về chuỗi có dấu chấm ngăn cách hàng nghìn và hậu tố "đ". Ví dụ 1500000 → "1.500.000đ".',
        steps: ['Chuyển số thành chuỗi.', 'Chèn dấu chấm mỗi 3 chữ số từ phải sang (regex hoặc vòng lặp).'],
        hint: "String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.')",
        starter: 'function formatVND(n) {\n  \n}\n',
        tests: [["formatVND(1500000)", '1.500.000đ'], ['formatVND(0)', '0đ'], ['formatVND(999)', '999đ'], ['formatVND(12345678)', '12.345.678đ']],
        solution: "function formatVND(n) {\n  return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + 'đ';\n}" },
      { id: 'cl-order', title: 'Luồng đặt hàng an toàn', level: 'Vừa', lessons: [38, 39],
        brief: 'Xử lý POST /order: nhận giỏ hàng từ client nhưng tự tính lại mọi thứ ở server.',
        steps: ['Kiểm tra thông tin khách (tên, SĐT).', 'Với từng item: lấy tour từ DB, kiểm tra còn chỗ, lấy giá từ DB.', 'Tạo mã đơn, lưu đơn với trạng thái "chờ thanh toán".', 'Trừ số chỗ còn lại và trả về mã đơn.'],
        hint: 'Không bao giờ tin price, total gửi từ client.',
        solution: `module.exports.createPost = async (req, res) => {
  const { fullName, phone, items, paymentMethod } = req.body;
  if (!fullName || !/^0\\d{9}$/.test(phone)) return res.json({ code: 'error', message: 'Thông tin không hợp lệ' });

  const lines = [];
  for (const item of items) {
    const tour = await Tour.findOne({ _id: item.tourId, status: 'active', deleted: false });
    if (!tour || tour.stock < item.quantity) {
      return res.json({ code: 'error', message: 'Tour đã hết chỗ' });
    }
    lines.push({ tourId: tour.id, name: tour.name, price: tour.priceNew, quantity: item.quantity });
  }

  const total = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const order = await Order.create({
    code: 'OD' + Date.now(), fullName, phone, items: lines, total,
    paymentMethod, paymentStatus: 'unpaid', status: 'initial',
  });

  for (const l of lines) await Tour.updateOne({ _id: l.tourId }, { $inc: { stock: -l.quantity } });
  res.json({ code: 'success', orderCode: order.code });
};` },
      { id: 'cl-sign', title: 'Xác minh chữ ký thanh toán', level: 'Khó', lessons: [40, 41],
        brief: 'Viết hàm xác minh callback từ cổng thanh toán bằng HMAC.',
        steps: ['Lấy chuỗi dữ liệu theo đúng tài liệu cổng (ZaloPay: data; VNPay: query đã sắp xếp, bỏ chữ ký).', 'Tạo HMAC (SHA256 cho ZaloPay key2, SHA512 cho VNPay) bằng khoá bí mật.', 'So sánh với chữ ký nhận được; khớp mới cập nhật đơn hàng.'],
        hint: "crypto.createHmac('sha256', key).update(data).digest('hex')",
        solution: `const crypto = require('crypto');

// ZaloPay callback
module.exports.zalopayCallback = async (req, res) => {
  const { data, mac } = req.body;
  const expected = crypto.createHmac('sha256', process.env.ZALOPAY_KEY2).update(data).digest('hex');
  if (mac !== expected) {
    return res.json({ return_code: -1, return_message: 'mac not equal' });
  }
  const payload = JSON.parse(data);
  const { orderCode } = JSON.parse(payload.embed_data);
  await Order.updateOne({ code: orderCode }, { paymentStatus: 'paid' });
  res.json({ return_code: 1, return_message: 'success' });
};` },
    ],
  },

  /* ---------------- 09 · TypeScript ---------------- */
  m9: {
    quiz: [
      { q: 'Điểm khác biệt chính của TypeScript so với JavaScript là gì?', options: ['Chạy nhanh hơn trên trình duyệt', 'Thêm hệ thống kiểu tĩnh, phát hiện lỗi khi biên dịch', 'Không cần Node.js', 'Là ngôn ngữ backend riêng'], answer: 1,
        explain: 'TS biên dịch ra JS; kiểu chỉ tồn tại lúc phát triển.' },
      { q: "let age: number = '18'; sẽ xảy ra điều gì?", options: ['Chạy bình thường', 'Báo lỗi kiểu khi biên dịch', 'Tự đổi thành số 18', 'Bị bỏ qua'], answer: 1,
        explain: "Type 'string' is not assignable to type 'number'." },
      { q: 'interface dùng để làm gì?', options: ['Mô tả hình dạng (các trường và kiểu) của object', 'Tạo vòng lặp', 'Import module', 'Khai báo hằng số'], answer: 0,
        explain: 'Ví dụ: interface Job { title: string; salary: number }' },
      { q: 'Dấu ? trong email?: string nghĩa là gì?', options: ['Bắt buộc', 'Thuộc tính tuỳ chọn (có thể undefined)', 'Kiểu any', 'Mảng'], answer: 1,
        explain: 'Khi dùng nên kiểm tra tồn tại hoặc dùng optional chaining ?.' },
      { q: 'Union type string | number nghĩa là gì?', options: ['Vừa là string vừa là number', 'Là một trong hai kiểu', 'Tự chuyển đổi qua lại', 'Lỗi cú pháp'], answer: 1,
        explain: 'Dùng typeof để thu hẹp (narrowing) trước khi xử lý.' },
      { q: 'Nên hạn chế dùng kiểu nào vì nó tắt kiểm tra kiểu?', options: ['unknown', 'any', 'never', 'void'], answer: 1,
        explain: 'Nếu chưa biết kiểu, ưu tiên unknown rồi thu hẹp.' },
    ],
    tasks: [
      { id: 'ts-model', title: 'Định kiểu cho dữ liệu việc làm', level: 'Dễ', lessons: [42],
        brief: 'Khai báo kiểu cho Job, Company và viết hàm lọc có định kiểu.',
        steps: ['type JobLevel = "intern" | "fresher" | "junior" | "senior".', 'interface Company, interface Job (có companyId, technologies: string[], salaryMax?: number).', 'Viết filterJobs(jobs: Job[], level?: JobLevel): Job[].'],
        hint: 'Tham số tuỳ chọn level?: JobLevel; nếu không truyền thì trả về toàn bộ.',
        solution: `type JobLevel = 'intern' | 'fresher' | 'junior' | 'senior';

interface Company {
  id: string;
  name: string;
  city: string;
}

interface Job {
  id: string;
  title: string;
  companyId: string;
  level: JobLevel;
  technologies: string[];
  salaryMin: number;
  salaryMax?: number;
}

function filterJobs(jobs: Job[], level?: JobLevel): Job[] {
  return level ? jobs.filter(j => j.level === level) : jobs;
}` },
      { id: 'ts-express', title: 'Dự án Express + TypeScript', level: 'Vừa', lessons: [43],
        brief: 'Khởi tạo backend Project 2 bằng TypeScript.',
        steps: ['Cài typescript, ts-node-dev, @types/node, @types/express (dạng dev).', 'npx tsc --init, đặt outDir "dist", rootDir "src".', 'Viết src/index.ts với Request, Response có kiểu.', 'Script dev chạy ts-node-dev, build chạy tsc.'],
        hint: 'Cài @types/... để có gợi ý kiểu cho thư viện viết bằng JS.',
        solution: `yarn add express cors dotenv
yarn add -D typescript ts-node-dev @types/node @types/express @types/cors
npx tsc --init

// package.json
"scripts": {
  "dev": "ts-node-dev --respawn src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js"
}

// src/index.ts
import express, { Request, Response } from 'express';
const app = express();
const port = Number(process.env.PORT) || 4000;

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'API tuyển dụng đang chạy' });
});

app.listen(port, () => console.log('API: http://localhost:' + port));` },
    ],
  },

  /* ---------------- 10 · Project 2 · Website tuyển dụng ---------------- */
  m10: {
    quiz: [
      { q: 'Có hai vai trò ứng viên và nhà tuyển dụng. Bảo vệ route thế nào là hợp lý?', options: ['Dùng chung một middleware không kiểm tra vai trò', 'Mỗi vai trò có middleware xác thực riêng, hoặc kiểm tra role', 'Phân biệt bằng CSS', 'Không cần'], answer: 1,
        explain: 'Nhà tuyển dụng không được gọi API của ứng viên và ngược lại.' },
      { q: 'Backend và front-end chạy khác domain. Cần cấu hình gì để front-end gọi được API?', options: ['CORS (kèm credentials nếu dùng cookie)', 'Tắt JavaScript', 'Dùng iframe', 'Đổi cổng MongoDB'], answer: 0,
        explain: 'cors({ origin: URL_FE, credentials: true }) và fetch(..., { credentials: "include" }).' },
      { q: 'Nội dung HTML soạn bằng TinyMCE cần xử lý gì trước khi hiển thị?', options: ['Không cần làm gì', 'Lọc (sanitize) để chống XSS', 'Mã hoá base64', 'Chuyển sang Pug'], answer: 1,
        explain: 'Dùng thư viện như sanitize-html để loại bỏ <script> và thuộc tính nguy hiểm.' },
      { q: 'Upload file CV cần kiểm tra những gì?', options: ['Chỉ tên file', 'Định dạng (mime), dung lượng tối đa và nơi lưu an toàn', 'Màu sắc file', 'Không cần kiểm tra'], answer: 1,
        explain: 'Ví dụ chỉ nhận PDF ≤ 5MB, lưu lên cloud storage thay vì thư mục public.' },
      { q: 'Job có mảng technologies. Truy vấn nào tìm job dùng "nodejs"?', options: ["{ technologies: 'nodejs' }", 'Phải dùng vòng lặp for', 'Không làm được trong MongoDB', "{ technologies: { $size: 'nodejs' } }"], answer: 0,
        explain: 'MongoDB tự khớp khi mảng chứa giá trị đó.' },
      { q: 'Một công ty có nhiều job. Lưu quan hệ thế nào hợp lý?', options: ['Job có trường companyId tham chiếu công ty', 'Copy toàn bộ dữ liệu công ty vào mỗi job, không có id', 'Ghép job vào tên công ty', 'Không cần liên kết'], answer: 0,
        explain: 'Quan hệ 1 – nhiều: lưu khoá ngoại ở phía "nhiều".' },
    ],
    tasks: [
      { id: 'job-filter', title: 'Bộ lọc việc làm', level: 'Vừa', lessons: [49, 50],
        brief: 'Viết filterJobs(jobs, { language, city, keyword }). Mọi điều kiện đều tuỳ chọn; keyword tìm trong title, không phân biệt hoa thường. Trả về mảng id.',
        steps: ['Bỏ qua điều kiện nào không được truyền.', 'language: job.technologies có chứa.', 'city: so sánh bằng.', 'keyword: title.toLowerCase().includes(...).'],
        hint: 'Viết điều kiện dạng (!language || job.technologies.includes(language)).',
        starter: 'function filterJobs(jobs, { language, city, keyword } = {}) {\n  \n}\n',
        tests: [
          ["filterJobs([{id:1,title:'Backend NodeJS',city:'hn',technologies:['nodejs','mongodb']},{id:2,title:'Frontend React',city:'hcm',technologies:['reactjs']},{id:3,title:'Fullstack Node',city:'hcm',technologies:['nodejs','reactjs']}], { language: 'nodejs' })", [1, 3]],
          ["filterJobs([{id:1,title:'Backend NodeJS',city:'hn',technologies:['nodejs','mongodb']},{id:2,title:'Frontend React',city:'hcm',technologies:['reactjs']},{id:3,title:'Fullstack Node',city:'hcm',technologies:['nodejs','reactjs']}], { city: 'hcm', keyword: 'node' })", [3]],
          ["filterJobs([{id:1,title:'A',city:'hn',technologies:[]}])", [1]],
        ],
        solution: 'function filterJobs(jobs, { language, city, keyword } = {}) {\n  const kw = keyword ? keyword.toLowerCase() : \'\';\n  return jobs\n    .filter(job =>\n      (!language || job.technologies.includes(language)) &&\n      (!city || job.city === city) &&\n      (!kw || job.title.toLowerCase().includes(kw)))\n    .map(job => job.id);\n}' },
      { id: 'job-apply', title: 'API ứng tuyển kèm CV', level: 'Vừa', lessons: [51, 52],
        brief: 'POST /jobs/:id/apply nhận file CV PDF ≤ 5MB, chặn ứng tuyển trùng.',
        steps: ['Cấu hình multer: chỉ nhận application/pdf, giới hạn 5MB.', 'Kiểm tra job tồn tại.', 'Nếu ứng viên đã nộp CV cho job này thì trả lỗi.', 'Lưu CV { jobId, candidateId, fileUrl, status: "pending" }.'],
        hint: 'Tạo unique index { jobId: 1, candidateId: 1 } để database cũng chặn trùng.',
        solution: `const multer = require('multer');
const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, file.mimetype === 'application/pdf'),
});

router.post('/jobs/:id/apply', verifyCandidate, upload.single('cv'), async (req, res) => {
  if (!req.file) return res.status(400).json({ code: 'error', message: 'Vui lòng gửi CV dạng PDF ≤ 5MB' });

  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ code: 'error', message: 'Không tìm thấy công việc' });

  const existed = await CV.findOne({ jobId: job.id, candidateId: req.account.id });
  if (existed) return res.json({ code: 'error', message: 'Bạn đã ứng tuyển công việc này' });

  const fileUrl = await uploadToCloud(req.file); // Cloudinary / S3...
  await CV.create({ jobId: job.id, candidateId: req.account.id, fileUrl, status: 'pending' });
  res.json({ code: 'success', message: 'Ứng tuyển thành công!' });
});` },
      { id: 'job-db', title: 'Thiết kế database cho website tuyển dụng', level: 'Khó', lessons: [53],
        brief: 'Tự thiết kế lại các collection và quan hệ trước khi xem lời giải.',
        steps: ['Liệt kê thực thể: ứng viên, nhà tuyển dụng/công ty, công việc, CV ứng tuyển, thành phố.', 'Xác định quan hệ 1 – nhiều và nơi lưu khoá tham chiếu.', 'Chọn index cho các truy vấn hay dùng (lọc theo thành phố, ngôn ngữ, công ty).'],
        hint: 'Vẽ sơ đồ ERD trên giấy hoặc dbdiagram.io trước.',
        solution: `accounts_candidate { _id, fullName, email(unique), password, phone, avatar }
accounts_company   { _id, companyName, email(unique), password, cityId, address, logo, description }
cities             { _id, name }
jobs               { _id, companyId → accounts_company, title, level, workingForm,
                     salaryMin, salaryMax, technologies[], description(HTML đã sanitize),
                     createdAt }   index: { companyId }, { technologies }, { createdAt: -1 }
cvs                { _id, jobId → jobs, candidateId → accounts_candidate, fileUrl,
                     status: pending|approved|rejected, viewed: Boolean }
                   unique index: { jobId, candidateId }` },
      { id: 'job-cv', title: 'Viết CV xin việc Backend', level: 'Dễ', lessons: [53],
        brief: 'Đóng gói những gì đã học thành CV xin thực tập hoặc fresher.',
        steps: ['Mục dự án: Project 1 (đặt tour) và Project 2 (tuyển dụng) kèm link deploy và GitHub.', 'Mỗi dự án nêu 3–4 ý: công nghệ, tính năng bạn tự làm (JWT, phân quyền, ZaloPay/VNPay…).', 'Kỹ năng: Node.js, Express, MongoDB, TypeScript, Git.', 'CV dài 1 trang, xuất PDF, đặt tên Ho-Ten-Backend.pdf.'],
        hint: 'Ghi rõ kết quả cụ thể, ví dụ "Tích hợp thanh toán ZaloPay và VNPay, xác minh chữ ký HMAC".',
        solution: `Gợi ý bố cục:
1. Họ tên · Vị trí ứng tuyển · Email · SĐT · GitHub
2. Mục tiêu (2 dòng)
3. Kỹ năng: Node.js, Express, MongoDB/Mongoose, TypeScript, Pug, Git, REST API
4. Dự án
   - Website đặt tour (Node.js, Express, MongoDB, Pug)
     • Trang quản trị: danh mục đa cấp, lọc, tìm kiếm, phân trang, phân quyền
     • Xác thực JWT, quên mật khẩu OTP qua email
     • Giỏ hàng, đặt tour, thanh toán ZaloPay & VNPay · Demo: … · Code: …
   - Website tuyển dụng IT (TypeScript, Express, MongoDB)
     • Hai vai trò ứng viên / nhà tuyển dụng, ứng tuyển kèm CV, duyệt CV
5. Học vấn & chứng chỉ` },
    ],
  },
};
