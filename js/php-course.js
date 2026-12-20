/* =========================================================
   KHÓA HỌC 2: PHP 8, MYSQL & LARAVEL (CHUẨN HIỆN ĐẠI 2026)
   Tổng hợp từ các nguồn học miễn phí chất lượng cao:
   - Tiếng Việt: Nguyễn Đức Hoàng, Hoàng An Unicode, Trần Quốc Huy (Wecommit), Toidicode
   - Quốc tế: Laracasts (Jeffrey Way), Program With Gio, Bro Code, SQLBolt, PHP The Right Way, W3Schools
   ========================================================= */
(function () {
  const yt = (id, dur, channel, label = 'Bài giảng') => ({ src: 'yt', id, dur, channel, label });
  const link = (title, url, site) => ({ title, url, site });

  /* Cơ sở dữ liệu mẫu dùng để chạy trực tiếp các bài tập truy vấn MySQL trên trình duyệt */
  window.SQL_DB = {
    categories: [
      { id: 1, name: 'Điện thoại', slug: 'dien-thoai' },
      { id: 2, name: 'Laptop', slug: 'laptop' },
      { id: 3, name: 'Phụ kiện', slug: 'phu-kien' },
    ],
    products: [
      { id: 1, name: 'iPhone 16', category_id: 1, price: 22000000, stock: 12, status: 'active' },
      { id: 2, name: 'MacBook Air M3', category_id: 2, price: 27500000, stock: 5, status: 'active' },
      { id: 3, name: 'Chuột Logitech MX', category_id: 3, price: 2400000, stock: 0, status: 'active' },
      { id: 4, name: 'Tai nghe Sony WH', category_id: 3, price: 6500000, stock: 8, status: 'active' },
      { id: 5, name: 'ThinkPad X1 Carbon', category_id: 2, price: 34000000, stock: 3, status: 'inactive' },
      { id: 6, name: 'Bàn phím cơ Keychron', category_id: 3, price: 2100000, stock: 15, status: 'active' },
    ],
    users: [
      { id: 1, full_name: 'Nguyễn Hùng', email: 'hung@example.com', role: 'admin' },
      { id: 2, full_name: 'Trần Minh', email: 'minh@example.com', role: 'customer' },
      { id: 3, full_name: 'Lê Lan', email: 'lan@example.com', role: 'customer' },
    ],
    orders: [
      { id: 101, user_id: 2, total: 24100000, status: 'paid' },
      { id: 102, user_id: 3, total: 6500000, status: 'paid' },
      { id: 103, user_id: 2, total: 27500000, status: 'pending' },
      { id: 104, user_id: 2, total: 2100000, status: 'paid' },
    ],
  };

  window.PHP_COURSE = {
    id: 'php-mysql',
    badge: 'PHP',
    hue: 246,
    title: 'PHP 8, MySQL & Laravel',
    shortTitle: 'PHP 8 & MySQL',
    subtitle: 'Chuẩn hiện đại 2026 · 7 chặng · PDO · MVC · Laravel',
    homeUrl: 'https://laracasts.com/series/php-for-beginners-2023-edition',
    homeUrlTitle: 'Lộ trình gốc Laracasts PHP For Beginners',
    homeUrlSub: 'laracasts.com · Kèm video Tiếng Việt chọn lọc',

    modules: [
      {
        id: 'pm1', hue: 205, title: 'MySQL nền tảng & Tối ưu Index',
        desc: 'Nắm vững truy vấn SQL, liên kết bảng JOIN và tư duy đánh Index chuẩn thực tế.',
        lessons: [
          {
            n: 'p1', num: 1, title: 'Toàn tập MySQL Database từ gốc',
            tags: ['MySQL', 'SELECT', 'CRUD'],
            desc: 'Hiểu kiến trúc cơ sở dữ liệu quan hệ, kiểu dữ liệu, khoá chính/ngoại và các truy vấn SELECT, INSERT, UPDATE, DELETE cốt lõi.',
            videos: [
              yt('TslBGnENTFw', '1:42:51', 'Trần Quốc Huy · Wecommit', 'Tiếng Việt (Trọn bộ)'),
              yt('5OdVJbNCSso', '3:00:00', 'Bro Code', 'English (SQL Full Course)'),
            ],
            links: [
              link('Luyện gõ SELECT tương tác (Bài 1–5)', 'https://sqlbolt.com/lesson/select_queries_introduction', 'SQLBolt'),
              link('Tra cứu cú pháp MySQL', 'https://www.w3schools.com/mysql/', 'W3Schools'),
            ],
          },
          {
            n: 'p2', num: 2, title: 'Kết nối nhiều bảng với JOIN & Subquery',
            tags: ['JOIN', 'GROUP BY', 'Subquery'],
            desc: 'Liên kết dữ liệu giữa nhiều bảng bằng INNER JOIN, LEFT JOIN, gom nhóm thống kê GROUP BY và truy vấn lồng nhau.',
            videos: [
              yt('mSnte-Ovm10', '25:47', 'Program With Gio', 'MySQL cho lập trình viên PHP'),
              yt('G3lJAxg1cy8', '5:04', 'Bro Code', 'MySQL JOIN trong 5 phút'),
              yt('i5acg3Hvu6g', '6:46', 'Bro Code', 'MySQL Subqueries'),
            ],
            links: [
              link('Thực hành Multi-table JOINs (Bài 6–7)', 'https://sqlbolt.com/lesson/select_queries_with_joins', 'SQLBolt'),
              link('Thực hành GROUP BY & Aggregates (Bài 10–11)', 'https://sqlbolt.com/lesson/select_queries_with_aggregates', 'SQLBolt'),
            ],
          },
          {
            n: 'p3', num: 3, title: 'Đánh Index & Tối ưu hiệu năng MySQL',
            tags: ['Index', 'Performance', 'MySQL 8'],
            desc: 'Vì sao đánh Index rồi mà truy vấn vẫn chậm? Nắm nguyên lý hoạt động của B-Tree Index để thiết kế CSDL chịu tải tốt.',
            videos: [
              yt('GYn8dwwPBvo', '25:17', 'Trần Quốc Huy · Wecommit', 'Tại sao DB không chọn Index?'),
              yt('xC1662uBym8', '1:30:46', 'Trần Quốc Huy · Wecommit', 'Nguyên lý 3+2 tối ưu Database'),
            ],
            links: [
              link('Khóa học MySQL for Developers (Schema & Indexing)', 'https://planetscale.com/learn/courses/mysql-for-developers', 'PlanetScale'),
            ],
          },
        ],
      },

      {
        id: 'pm2', hue: 246, title: 'PHP 8 Nền tảng hiện đại',
        desc: 'Cài đặt Laragon, làm chủ cú pháp PHP 8.x, mảng kết hợp, hàm ẩn danh và tách giao diện.',
        lessons: [
          {
            n: 'p4', num: 4, title: 'Nhập môn PHP 8 & Cài đặt môi trường',
            tags: ['PHP 8', 'Laragon', 'XAMPP'],
            desc: 'Tổng quan cách PHP vận hành phía Server, cài đặt môi trường phát triển và chạy chương trình PHP 8 đầu tiên.',
            videos: [
              yt('r1qie9pDweE', '2:58:07', 'Nguyễn Đức Hoàng', 'Tiếng Việt (PHP 8 trọn bộ 3h)'),
              yt('0KVkhKxGlBs', '16:53', 'Hoàng An Unicode', 'Giới thiệu ngôn ngữ PHP'),
              yt('sVbEyFZKgqk', '7:00', 'Program With Gio', 'Learn PHP 8 The Right Way'),
            ],
            links: [
              link('Tải Laragon (PHP 8 + MySQL gọn nhẹ cho Windows)', 'https://laragon.org/download/', 'Laragon'),
              link('Cẩm nang PHP The Right Way – Bắt đầu đúng chuẩn', 'https://phptherightway.com/#getting_started', 'PHP The Right Way'),
            ],
          },
          {
            n: 'p5', num: 5, title: 'Cú pháp cốt lõi, Biến & Kiểu dữ liệu',
            tags: ['Syntax', 'Variables', 'Types'],
            desc: 'Thẻ mở PHP, biến, chuỗi nội suy, câu điều kiện và cách nhúng dữ liệu gọn gàng vào HTML.',
            videos: [
              yt('Nu-KcUO3q_U', '8:10', 'Laracasts', 'Ep 03 · Your First PHP Tag'),
              yt('EX3qQqdm16I', '1:14:04', 'Laravel Official', 'PHP Fundamentals Full'),
            ],
            links: [
              link('Tra cứu cú pháp & kiểu dữ liệu PHP', 'https://www.w3schools.com/php/php_datatypes.asp', 'W3Schools'),
              link('Chuỗi bài đọc PHP cơ bản tiếng Việt', 'https://toidicode.com/hoc-php', 'Toidicode'),
            ],
          },
          {
            n: 'p6', num: 6, title: 'Mảng kết hợp (Associative Arrays) & Vòng lặp',
            tags: ['Arrays', 'foreach'],
            desc: 'Cấu trúc dữ liệu quan trọng nhất trong PHP: mảng chỉ số, mảng kết hợp key => value và duyệt mảng bằng foreach.',
            videos: [
              yt('8cVk6qVO99w', '8:38', 'Laracasts', 'Ep 06 · Arrays'),
            ],
            links: [
              link('Bài học & mã nguồn trên Laracasts', 'https://laracasts.com/series/php-for-beginners-2023-edition', 'Laracasts'),
              link('Các hàm xử lý mảng trong PHP', 'https://www.w3schools.com/php/php_arrays.asp', 'W3Schools'),
            ],
          },
          {
            n: 'p7', num: 7, title: 'Hàm, Lambda Functions & Named Arguments',
            tags: ['Functions', 'PHP 8', 'Named Args'],
            desc: 'Tách logic thành hàm tái sử dụng, dùng hàm vô danh (Lambda/Arrow Function), array_filter và tính năng Named Arguments của PHP 8.',
            videos: [
              yt('DHOp_jIULOw', '11:12', 'Hoàng An Unicode', 'Tiếng Việt · Named Arguments PHP 8'),
              yt('cFpBK2EBrMY', '12:09', 'Laracasts', 'Ep 09 · Lambda Functions'),
            ],
            links: [
              link('Tài liệu chính thức PHP 8 Functions', 'https://www.php.net/manual/en/language.functions.php', 'PHP.net'),
            ],
          },
          {
            n: 'p8', num: 8, title: 'Tách giao diện Partials & Superglobals',
            tags: ['Partials', '$_GET', '$_SERVER'],
            desc: 'Tổ chức giao diện thành các phần dùng chung (header, nav, footer) và đọc thông tin request qua $_GET, $_SERVER.',
            videos: [
              yt('dda0u9I2mog', '9:11', 'Laracasts', 'Ep 13 · Partials'),
              yt('Qy9d-kMDTnw', '12:58', 'Laracasts', 'Ep 14 · Superglobals'),
            ],
            links: [
              link('Mã nguồn mẫu từng tập của Laracasts', 'https://github.com/laracasts/PHP-For-Beginners-Series', 'GitHub'),
            ],
          },
        ],
      },

      {
        id: 'pm3', hue: 162, title: 'Kết nối MySQL an toàn với PDO',
        desc: 'Dùng PDO và Prepared Statements để tương tác MySQL, phòng chống triệt để SQL Injection và XSS.',
        lessons: [
          {
            n: 'p9', num: 9, title: 'Khởi tạo MySQL & Bước đầu kết nối PDO',
            tags: ['PDO', 'MySQL', 'DSN'],
            desc: 'Tạo bảng dữ liệu và kết nối từ PHP 8 tới MySQL bằng class PDO chuẩn với bộ mã utf8mb4.',
            videos: [
              yt('hgecYFLOiuE', '6:10', 'Laracasts', 'Ep 16 · Create a MySQL Database'),
              yt('9XMerRvEMSI', '14:25', 'Laracasts', 'Ep 17 · PDO First Steps'),
            ],
            links: [
              link('Hướng dẫn PDO chuẩn trong PHP The Right Way', 'https://phptherightway.com/#databases_and_pdo', 'PHP The Right Way'),
              link('Kết nối PDO trong PHP (Tiếng Việt)', 'https://toidicode.com/ket-noi-database-bang-pdo-trong-php-99.html', 'Toidicode'),
            ],
          },
          {
            n: 'p10', num: 10, title: 'Lỗ hổng SQL Injection & Prepared Statements',
            tags: ['SQL Injection', 'Prepared Statements', 'Security'],
            desc: 'Tận mắt thấy hacker khai thác câu SQL nối chuỗi như thế nào và cách khóa chặt lỗ hổng bằng prepare() + execute().',
            videos: [
              yt('ZCdbjkjxuEE', '10:57', 'Laracasts', 'Ep 20 · SQL Injection Explained'),
              yt('wcD5HlEHrnc', '25:19', 'Program With Gio', 'Chuyên sâu PDO & Prepared Statements'),
            ],
            links: [
              link('Bảo mật cơ sở dữ liệu & SQL Injection', 'https://phptherightway.com/#data_filtering', 'PHP The Right Way'),
            ],
          },
          {
            n: 'p11', num: 11, title: 'Đóng gói Class Database, .env & Transaction',
            tags: ['Database Class', 'Transaction', 'dotenv'],
            desc: 'Tái cấu trúc kết nối PDO thành class Database dùng lại toàn dự án, đọc cấu hình từ .env và đảm bảo toàn vẹn dữ liệu bằng Transaction.',
            videos: [
              yt('nnH7sKv_sbA', '10:35', 'Laracasts', 'Ep 18 · Extract a Database Class'),
              yt('e6yLUvpcOZo', '17:02', 'Program With Gio', 'PDO Transactions & .env'),
            ],
            links: [
              link('Thư viện vlucas/phpdotenv', 'https://github.com/vlucas/phpdotenv', 'GitHub'),
            ],
          },
          {
            n: 'p12', num: 12, title: 'Xử lý Form, Validation & Chống XSS',
            tags: ['Form', 'Validation', 'XSS'],
            desc: 'Kiểm tra dữ liệu người dùng gửi qua $_POST và luôn escape đầu ra bằng htmlspecialchars() để chặn mã độc JavaScript.',
            videos: [
              yt('dJBa2VGCF-M', '8:22', 'Laracasts', 'Ep 26 · Always Escape Untrusted Input'),
              yt('Dai-cw3k_qk', '12:51', 'Laracasts', 'Ep 27 · Form Validation'),
            ],
            links: [
              link('Xử lý & Validate Form trong PHP', 'https://www.w3schools.com/php/php_form_validation.asp', 'W3Schools'),
            ],
          },
        ],
      },

      {
        id: 'pm4', hue: 32, title: 'OOP, Composer & Chuẩn PSR-4',
        desc: 'Viết hướng đối tượng hiện đại trong PHP 8 và quản lý thư viện chuyên nghiệp với Composer.',
        lessons: [
          {
            n: 'p13', num: 13, title: 'Lập trình hướng đối tượng (OOP) trong PHP 8',
            tags: ['OOP', 'Class', 'Models'],
            desc: 'Class, thuộc tính có kiểu, Constructor Property Promotion và cách tách tầng Model thao tác dữ liệu.',
            videos: [
              yt('1SujQeVK4MU', '4:19', 'Program With Gio', 'Giới thiệu OOP trong PHP 8'),
              yt('iCKzIIE4w5E', '22:49', 'Program With Gio', 'PDO Models & Refactoring'),
            ],
            links: [
              link('Chuỗi bài OOP PHP tiếng Việt', 'https://toidicode.com/hoc-php-huong-doi-tuong', 'Toidicode'),
            ],
          },
          {
            n: 'p14', num: 14, title: 'Namespace & Tự động nạp lớp (Autoloading)',
            tags: ['Namespace', 'spl_autoload_register'],
            desc: 'Loại bỏ hàng loạt lệnh require thủ công bằng Namespace và cơ chế tự động nạp file class khi cần.',
            videos: [
              yt('cayyhoFnqSY', '19:37', 'Laracasts', 'Ep 30 · Autoloading & Extraction'),
            ],
            links: [
              link('Quy chuẩn PSR-4 Autoloader', 'https://www.php-fig.org/psr/psr-4/', 'PHP-FIG'),
            ],
          },
          {
            n: 'p15', num: 15, title: 'Composer & Quản lý gói chuẩn PSR-4',
            tags: ['Composer', 'PSR-4'],
            desc: 'Sử dụng Composer (tương tự npm/yarn bên Node.js) để quản lý thư viện bên thứ ba và autoload toàn bộ dự án.',
            videos: [
              yt('MJH1geEYMRI', '13:13', 'Laracasts', 'Ep 47 · Composer & Free Autoloading'),
              yt('rqzYdHdyMH0', '21:50', 'Program With Gio', 'Coding Standards, PSR-4 & Composer'),
            ],
            links: [
              link('Tải và cài đặt Composer', 'https://getcomposer.org/', 'Composer'),
              link('Dependency Management với Composer', 'https://phptherightway.com/#dependency_management', 'PHP The Right Way'),
            ],
          },
        ],
      },

      {
        id: 'pm5', hue: 338, title: 'Tự xây dựng mô hình MVC bằng PHP thuần',
        desc: 'Chuỗi bài thực chiến tiếng Việt của Hoàng An Unicode kết hợp Laracasts: tự dựng khung MVC từ con số 0.',
        lessons: [
          {
            n: 'p16', num: 16, title: 'Kiến trúc MVC & Khởi tạo khung dự án',
            tags: ['MVC', 'Rewrite URL', '.htaccess'],
            desc: 'Hiểu luồng đi của Request qua Front Controller (index.php), cấu hình .htaccess Rewrite URL và chia thư mục chuẩn MVC.',
            videos: [
              yt('5lyugYFJXzk', '49:40', 'Hoàng An Unicode', 'Tiếng Việt · MVC Phần 1: Khởi tạo'),
              yt('siQUekpmImw', '18:03', 'Laracasts', 'Ep 15 · Make a PHP Router'),
            ],
            links: [
              link('Trọn bộ Playlist MVC PHP – Hoàng An Unicode', 'https://www.youtube.com/playlist?list=PL8y3hWbcppt0nl_IU1-PbRxKm69dn_Nix', 'YouTube'),
            ],
          },
          {
            n: 'p17', num: 17, title: 'Xây dựng tầng Models trong MVC',
            tags: ['MVC', 'Model'],
            desc: 'Thiết kế Base Model và các Model con đại diện cho bảng dữ liệu, tách biệt hoàn toàn truy vấn SQL khỏi Controller.',
            videos: [
              yt('UOcTfNc6E-U', '22:22', 'Hoàng An Unicode', 'Tiếng Việt · MVC Phần 2: Models'),
            ],
            links: [],
          },
          {
            n: 'p18', num: 18, title: 'Xây dựng tầng Views & Master Layout',
            tags: ['MVC', 'View', 'Master Layout'],
            desc: 'Hàm render View truyền dữ liệu từ Controller và kỹ thuật Master Layout giúp dùng chung khung giao diện cho mọi trang.',
            videos: [
              yt('pkIKcNRbjVQ', '16:27', 'Hoàng An Unicode', 'Tiếng Việt · MVC Phần 3: Views'),
              yt('cPiEMxmI9-w', '23:07', 'Hoàng An Unicode', 'Tiếng Việt · MVC Phần 4: Master Layout'),
            ],
            links: [],
          },
          {
            n: 'p19', num: 19, title: 'Hệ thống Định tuyến (Routes) & RESTful Controller',
            tags: ['Router', 'Controller', 'HTTP Methods'],
            desc: 'Xây dựng bộ định tuyến ánh xạ URL và phương thức GET/POST/DELETE tới đúng Controller tương ứng.',
            videos: [
              yt('UOmgRXKb5NQ', '33:17', 'Hoàng An Unicode', 'Tiếng Việt · MVC Phần 5: Routes'),
              yt('Org1A2288XA', '20:46', 'Laracasts', 'Ep 33 · Build a Better Router'),
              yt('ujEeegCcvJ4', '7:08', 'Laracasts', 'Ep 34 · One Request, One Controller'),
            ],
            links: [],
          },
          {
            n: 'p20', num: 20, title: 'Kết nối Database PDO vào bộ khung MVC',
            tags: ['MVC', 'PDO', 'Security'],
            desc: 'Tích hợp lớp Database PDO vào Base Model để hoàn thiện vòng đời Request → Router → Controller → Model → View.',
            videos: [
              yt('3uRGurE-Tbo', '44:12', 'Hoàng An Unicode', 'Tiếng Việt · MVC Phần 6: Database'),
              yt('QiO0uUwOiBg', '22:17', 'Program With Gio', 'PHP 8 MVC Pattern & Bảo mật View'),
            ],
            links: [],
          },
        ],
      },

      {
        id: 'pm6', hue: 184, title: 'Xác thực, Session & Bảo mật mật khẩu',
        desc: 'Xây dựng luồng Đăng ký, Đăng nhập, phân quyền phiên làm việc chuẩn bảo mật hiện đại.',
        lessons: [
          {
            n: 'p21', num: 21, title: 'Quản lý phiên làm việc với $_SESSION',
            tags: ['Session', 'Cookie', 'httpOnly'],
            desc: 'Cơ chế hoạt động của Session ID qua Cookie, lưu trữ thông tin đăng nhập và thông báo Flash Message.',
            videos: [
              yt('pwZGrknLLwo', '13:57', 'Laracasts', 'Ep 37 · Sessions 101'),
            ],
            links: [
              link('Quản lý Session an toàn trong PHP', 'https://www.php.net/manual/en/features.session.security.management.php', 'PHP.net'),
            ],
          },
          {
            n: 'p22', num: 22, title: 'Xây dựng tính năng Đăng ký tài khoản',
            tags: ['Register', 'Validation', 'PDO'],
            desc: 'Kiểm tra dữ liệu đầu vào, kiểm tra email trùng lặp trong MySQL và tạo tài khoản người dùng mới.',
            videos: [
              yt('xkeTqgCaW04', '19:00', 'Laracasts', 'Ep 38 · Register a New User'),
            ],
            links: [],
          },
          {
            n: 'p23', num: 23, title: 'Chuẩn băm mật khẩu password_hash & password_verify',
            tags: ['password_hash', 'Bcrypt', 'Auth'],
            desc: 'Tuyệt đối bỏ md5/sha1: sử dụng hàm chuẩn password_hash() và password_verify() tích hợp sẵn trong PHP 8.',
            videos: [
              yt('sPNautvNc5k', '4:50', 'Laracasts', 'Ep 40 · Manage Passwords Like This'),
            ],
            links: [
              link('Password Hashing chuẩn trong PHP The Right Way', 'https://phptherightway.com/#password_hashing', 'PHP The Right Way'),
            ],
          },
        ],
      },

      {
        id: 'pm7', hue: 12, title: 'Tiến lên Laravel hiện đại (Đi làm thực tế)',
        desc: 'Chuyển từ MVC thuần sang Laravel — framework PHP phổ biến số 1 tại các doanh nghiệp hiện nay.',
        lessons: [
          {
            n: 'p24', num: 24, title: 'Tổng quan & Khởi động nhanh với Laravel',
            tags: ['Laravel', 'Artisan', 'MVC'],
            desc: 'Làm quen hệ sinh thái Laravel, cấu trúc thư mục, công cụ dòng lệnh Artisan và luồng hoạt động tổng thể.',
            videos: [
              yt('iSsFV9hmxDk', '3:11:00', 'Nguyễn Đức Hoàng', 'Tiếng Việt (Laravel cơ bản 3h)'),
              yt('1NjOWtQ7S2o', '8:40', 'Laracasts', '30 Days Laravel · Ep 01: Hello Laravel'),
            ],
            links: [
              link('Khóa học 30 Days to Learn Laravel miễn phí', 'https://laracasts.com/series/30-days-to-learn-laravel-11', 'Laracasts'),
              link('Tài liệu chính thức Laravel', 'https://laravel.com/docs', 'Laravel Docs'),
            ],
          },
          {
            n: 'p25', num: 25, title: 'Routing, Blade Template & Layout Components',
            tags: ['Blade', 'Components', 'Routing'],
            desc: 'Khai báo Route ngắn gọn và xây dựng giao diện sạch đẹp bằng Blade Components (<x-layout>) chống XSS tự động.',
            videos: [
              yt('KHxGAOv2Emc', '6:49', 'Laracasts', 'Ep 02 · First Route & View'),
              yt('26-cqMlTu4E', '20:22', 'Laracasts', 'Ep 27 · From Design to Blade'),
            ],
            links: [],
          },
          {
            n: 'p26', num: 26, title: 'Migrations & Eloquent ORM với MySQL',
            tags: ['Migrations', 'Eloquent ORM', 'MySQL'],
            desc: 'Quản lý phiên bản bảng MySQL bằng code Migration và truy vấn dữ liệu hướng đối tượng cực gọn với Eloquent ORM.',
            videos: [
              yt('Iyy0XZ-ka9g', '17:02', 'Laracasts', 'Ep 08 · Migrations'),
              yt('EE3xSdol38k', '14:03', 'Laracasts', 'Ep 07 · Namespaces & Models'),
              yt('gHQ-OT8V5VU', '18:17', 'Laracasts', 'Ep 09 · Meet Eloquent'),
            ],
            links: [],
          },
          {
            n: 'p27', num: 27, title: 'Forms, Bảo vệ CSRF, Validation & CRUD hoàn chỉnh',
            tags: ['@csrf', 'Validation', 'CRUD', 'Auth'],
            desc: 'Hoàn thiện thêm/sửa/xoá (CRUD), chặn tấn công giả mạo request với @csrf và xây dựng hệ thống Đăng nhập chuẩn Laravel.',
            videos: [
              yt('pcZEC_AkZeA', '23:54', 'Laracasts', 'Ep 16 · Forms & CSRF Explained'),
              yt('tROESL4trkQ', '13:50', 'Laracasts', 'Ep 17 · Always Validate'),
              yt('syx1tWSZbL8', '20:32', 'Laracasts', 'Ep 18 · Edit, Update & Delete'),
              yt('rsF-Z-XKqsc', '17:50', 'Laracasts', 'Ep 21 · Login & Register System'),
            ],
            links: [
              link('Video gộp trọn bộ 30 Days to Learn Laravel (8.5 giờ)', 'https://www.youtube.com/watch?v=SqTdHCTWqks', 'YouTube'),
            ],
          },
        ],
      },
    ],

    resources: [
      { url: 'https://laracasts.com/series/php-for-beginners-2023-edition', name: 'laracasts.com', title: 'Laracasts · PHP For Beginners (Bản chuẩn PHP 8)', module: 'pm2', also: ['pm3', 'pm4', 'pm6'] },
      { url: 'https://github.com/laracasts/PHP-For-Beginners-Series', name: 'github.com/laracasts', title: 'Mã nguồn từng bài PHP For Beginners', module: 'pm3', also: ['pm2', 'pm5', 'pm6'] },
      { url: 'https://sqlbolt.com/', name: 'sqlbolt.com', title: 'SQLBolt · Học & gõ truy vấn SQL tương tác', module: 'pm1' },
      { url: 'https://planetscale.com/learn/courses/mysql-for-developers', name: 'planetscale.com', title: 'PlanetScale · MySQL for Developers (Index & Tối ưu)', module: 'pm1' },
      { url: 'https://phptherightway.com/', name: 'phptherightway.com', title: 'PHP The Right Way · Cẩm nang chuẩn PHP hiện đại', module: 'pm4', also: ['pm2', 'pm3', 'pm6'] },
      { url: 'https://www.youtube.com/playlist?list=PL8y3hWbcppt0nl_IU1-PbRxKm69dn_Nix', name: 'youtube.com · Hoàng An', title: 'Playlist Tự dựng MVC PHP – Hoàng An Unicode', module: 'pm5' },
      { url: 'https://www.w3schools.com/php/', name: 'w3schools.com/php', title: 'W3Schools · Tra cứu nhanh PHP & MySQL', module: 'pm2', also: ['pm1'] },
      { url: 'https://toidicode.com/hoc-php', name: 'toidicode.com', title: 'Toidicode · Tài liệu đọc PHP, OOP & PDO Tiếng Việt', module: 'pm3', also: ['pm4'] },
      { url: 'https://laracasts.com/series/30-days-to-learn-laravel-11', name: 'laracasts.com/laravel', title: 'Laracasts · 30 Days to Learn Laravel (Miễn phí)', module: 'pm7' },
      { url: 'https://laragon.org/download/', name: 'laragon.org', title: 'Laragon · Bộ cài PHP 8 + MySQL gọn nhẹ cho Windows', module: 'pm2' },
    ],
  };

  /* =========================================================
     TRẮC NGHIỆM & BÀI TẬP THỰC HÀNH CHO KHÓA PHP 8 & MYSQL
     - sql: chạy trực tiếp câu lệnh SQL trên CSDL mẫu SQL_DB trong trình duyệt
     - php: kiểm tra cấu trúc cú pháp PHP 8 & quy tắc bảo mật (PDO, password_hash, XSS…)
     ========================================================= */
  window.PHP_EXERCISES = {
    /* ---------------- 01 · MySQL & Index ---------------- */
    pm1: {
      quiz: [
        { q: 'Thứ tự đúng của các mệnh đề trong một câu truy vấn SELECT của MySQL là gì?',
          options: ['SELECT → WHERE → FROM → ORDER BY', 'SELECT → FROM → WHERE → GROUP BY → ORDER BY → LIMIT', 'FROM → SELECT → ORDER BY → WHERE', 'SELECT → FROM → ORDER BY → WHERE → GROUP BY'],
          answer: 1, explain: 'Trong MySQL, thứ tự viết chuẩn là SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT.' },
        { q: 'Khác biệt cốt lõi giữa INNER JOIN và LEFT JOIN là gì?',
          options: ['LEFT JOIN chạy nhanh hơn INNER JOIN', 'LEFT JOIN giữ lại tất cả bản ghi của bảng bên trái kể cả khi bảng bên phải không có dòng khớp', 'INNER JOIN chỉ dùng cho khoá chính', 'Không khác nhau'],
          answer: 1, explain: 'Với dòng không khớp ở bảng phải, LEFT JOIN vẫn trả về dòng bên trái và điền NULL cho các cột của bảng phải.' },
        { q: 'Trường hợp nào dưới đây thường làm MySQL KHÔNG tận dụng được B-Tree Index trên cột created_at?',
          options: ['WHERE created_at >= "2026-01-01"', 'WHERE YEAR(created_at) = 2026', 'WHERE created_at BETWEEN "2026-01-01" AND "2026-12-31"', 'ORDER BY created_at DESC LIMIT 10'],
          answer: 1, explain: 'Bọc cột trong hàm như YEAR(created_at) khiến MySQL phải tính hàm trên mọi dòng (Full Scan) thay vì tra cây B-Tree.' },
        { q: 'Lệnh nào trong MySQL giúp xem kế hoạch thực thi truy vấn và kiểm tra xem câu lệnh có dùng Index hay không?',
          options: ['SHOW INDEX', 'EXPLAIN SELECT ...', 'DESCRIBE table', 'CHECK QUERY'],
          answer: 1, explain: 'EXPLAIN (hoặc EXPLAIN ANALYZE trên MySQL 8+) cho biết key nào được chọn, số dòng phải quét (rows) và kiểu quét (type).' },
        { q: 'Để lọc kết quả SAU khi đã gom nhóm bằng GROUP BY (ví dụ: khách có tổng chi tiêu > 10 triệu), ta dùng mệnh đề nào?',
          options: ['WHERE SUM(total) > 10000000', 'HAVING SUM(total) > 10000000', 'FILTER SUM(total) > 10000000', 'LIMIT 10000000'],
          answer: 1, explain: 'WHERE lọc từng dòng trước khi gom nhóm; HAVING lọc các nhóm sau khi đã tính hàm tổng hợp như COUNT, SUM.' },
      ],
      tasks: [
        {
          id: 'sql-select-active', file: 'query.sql', title: 'Lọc & sắp xếp sản phẩm còn hàng', level: 'Dễ', lessons: ['p1'],
          brief: 'Trên bảng products (xem tab "Dữ liệu mẫu"), hãy lấy cột name và price của các sản phẩm đang hoạt động (status = \'active\') và còn tồn kho (stock > 0), sắp xếp theo giá tăng dần (price ASC).',
          steps: [
            'Chọn đúng 2 cột: name, price từ bảng products.',
            'Điều kiện WHERE kết hợp status = \'active\' AND stock > 0.',
            'Sắp xếp ORDER BY price ASC.',
          ],
          hint: "SELECT name, price FROM products WHERE status = 'active' AND stock > 0 ORDER BY price ASC;",
          starter: "-- Mở tab «Dữ liệu mẫu» bên trái để xem các bảng có sẵn\nSELECT \n",
          sql: {
            checks: [
              ['Chỉ lấy 2 cột name và price', 'cols.length === 2 && cols[0] === "name" && cols[1] === "price"'],
              ['Loại bỏ sản phẩm hết hàng (stock = 0) và ngừng bán (inactive)', 'rows.length === 4 && !rows.some(r => r.name.includes("Logitech") || r.name.includes("ThinkPad"))'],
              ['Sắp xếp giá tăng dần từ thấp đến cao', 'rows.length === 4 && rows[0].price === 2100000 && rows[3].price === 27500000'],
            ],
          },
          solution: `SELECT name, price
FROM products
WHERE status = 'active' AND stock > 0
ORDER BY price ASC;`,
        },
        {
          id: 'sql-join-category', file: 'join.sql', title: 'Kết nối sản phẩm với tên danh mục (JOIN)', level: 'Vừa', lessons: ['p2'],
          brief: 'Viết câu lệnh JOIN bảng products (p) với categories (c) để lấy danh sách gồm: tên sản phẩm (name), tên danh mục đặt bí danh là category, và giá (price) cho các sản phẩm có price <= 25000000, sắp xếp price giảm dần.',
          steps: [
            'SELECT p.name, c.name AS category, p.price.',
            'FROM products p JOIN categories c ON p.category_id = c.id.',
            'Lọc p.price <= 25000000 và sắp xếp ORDER BY p.price DESC.',
          ],
          hint: 'SELECT p.name, c.name AS category, p.price FROM products p JOIN categories c ON p.category_id = c.id WHERE p.price <= 25000000 ORDER BY p.price DESC;',
          starter: "-- Kết nối bảng products và categories\nSELECT \n",
          sql: {
            checks: [
              ['Sử dụng mệnh đề JOIN giữa products và categories', '/\\bjoin\\b/i.test(raw)'],
              ['Trả về đúng 3 cột: name, category, price', 'cols.join(",") === "name,category,price"'],
              ['Đúng 4 sản phẩm có giá ≤ 25.000.000, sắp xếp giá giảm dần', 'rows.length === 4 && rows[0].name === "iPhone 16" && rows[0].category === "Điện thoại" && rows[3].price === 2100000'],
            ],
          },
          solution: `SELECT p.name, c.name AS category, p.price
FROM products p
JOIN categories c ON p.category_id = c.id
WHERE p.price <= 25000000
ORDER BY p.price DESC;`,
        },
        {
          id: 'sql-group-revenue', file: 'revenue.sql', title: 'Thống kê doanh thu khách hàng đã thanh toán', level: 'Khó', lessons: ['p2', 'p3'],
          brief: 'Kết nối bảng users (u) và orders (o), thống kê các đơn đã thanh toán (o.status = \'paid\') theo từng khách hàng. Trả về: full_name, số đơn paid đặt tên là order_count, tổng tiền đặt tên là total_spent, sắp xếp total_spent giảm dần.',
          steps: [
            'JOIN users u với orders o qua u.id = o.user_id.',
            'Lọc WHERE o.status = \'paid\'.',
            'GROUP BY u.id, u.full_name và tính COUNT(*) AS order_count, SUM(o.total) AS total_spent.',
            'ORDER BY total_spent DESC.',
          ],
          hint: "SELECT u.full_name, COUNT(*) AS order_count, SUM(o.total) AS total_spent FROM users u JOIN orders o ON u.id = o.user_id WHERE o.status = 'paid' GROUP BY u.id, u.full_name ORDER BY total_spent DESC;",
          starter: "-- Thống kê số đơn & tổng chi tiêu (chỉ tính đơn status = 'paid')\nSELECT \n",
          sql: {
            checks: [
              ['Sử dụng GROUP BY cùng COUNT và SUM', '/group\\s+by/i.test(raw) && /count\\s*\\(/i.test(raw) && /sum\\s*\\(/i.test(raw)'],
              ['Trả về 3 cột: full_name, order_count, total_spent', 'cols.join(",") === "full_name,order_count,total_spent"'],
              ['Trần Minh có 2 đơn paid (26.200.000) và Lê Lan có 1 đơn paid (6.500.000)', 'rows.length === 2 && rows[0].full_name === "Trần Minh" && rows[0].order_count === 2 && rows[0].total_spent === 26200000 && rows[1].total_spent === 6500000'],
            ],
          },
          solution: `SELECT u.full_name, COUNT(*) AS order_count, SUM(o.total) AS total_spent
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE o.status = 'paid'
GROUP BY u.id, u.full_name
ORDER BY total_spent DESC;`,
        },
      ],
    },

    /* ---------------- 02 · PHP 8 Nền tảng ---------------- */
    pm2: {
      quiz: [
        { q: 'Khai báo nào ở đầu file PHP 8 bật chế độ kiểm tra kiểu dữ liệu nghiêm ngặt (không tự ép kiểu ngầm)?',
          options: ['use strict;', 'declare(strict_types=1);', '<?php strict ?>', 'set_strict(true);'],
          answer: 1, explain: 'declare(strict_types=1); đặt ngay dòng đầu tiên sau <?php giúp phát hiện sớm lỗi truyền sai kiểu tham số hoặc kiểu trả về.' },
        { q: 'Trong PHP 8, biểu thức match khác switch ở điểm quan trọng nào?',
          options: ['match so sánh nghiêm ngặt (===), trả về giá trị trực tiếp và không bị trôi nhánh (fall-through) khi thiếu break', 'match chỉ dùng cho chuỗi', 'match chậm hơn switch', 'match bắt buộc dùng từ khoá break'],
          answer: 0, explain: 'match dùng === thay vì ==, tự trả về biểu thức và báo UnhandledMatchError nếu không khớp nhánh nào mà thiếu default.' },
        { q: 'Cú pháp nào truy cập phần tử có khoá "email" trong mảng kết hợp $user của PHP?',
          options: ['$user.email', '$user["email"]', '$user->get("email")', 'email($user)'],
          answer: 1, explain: 'Mảng kết hợp dùng dấu ngoặc vuông $user[\'email\']; dấu -> dùng cho thuộc tính/phương thức của đối tượng (object).' },
        { q: 'Cú pháp Arrow Function ngắn gọn được giới thiệu từ PHP 7.4 / PHP 8 là gì?',
          options: ['($x) => $x * 2', 'fn($x) => $x * 2', 'function($x) => $x * 2', 'def($x) => $x * 2'],
          answer: 1, explain: 'Arrow function trong PHP bắt đầu bằng từ khoá fn(...) => biểu_thức và tự động đọc được biến của phạm vi bên ngoài.' },
        { q: 'Tính năng Named Arguments của PHP 8 cho phép làm gì khi gọi hàm?',
          options: ['Truyền đối số theo tên tham số (vd: createUser(name: "Hùng", role: "admin")) không phụ thuộc thứ tự các tham số tuỳ chọn', 'Đổi tên hàm lúc đang chạy', 'Tự tạo biến toàn cục', 'Bỏ qua các tham số bắt buộc'],
          answer: 0, explain: 'Named Arguments giúp code cực kỳ dễ đọc và không phải truyền hàng loạt giá trị mặc định ở giữa.' },
      ],
      tasks: [
        {
          id: 'php-strict-fn', file: 'price.php', title: 'Hàm tính giá PHP 8 với Strict Types', level: 'Dễ', lessons: ['p4', 'p5', 'p7'],
          brief: 'Viết file PHP bật strict_types và định nghĩa hàm calcFinalPrice(int $price, int $discountPercent = 0): int trả về giá sau giảm (làm tròn bằng (int) round(...)).',
          steps: [
            'Mở thẻ <?php và khai báo declare(strict_types=1); ở đầu file.',
            'Khai báo hàm calcFinalPrice có kiểu tham số int $price, int $discountPercent = 0 và kiểu trả về : int.',
            'Trả về giá sau giảm: (int) round($price * (100 - $discountPercent) / 100).',
          ],
          hint: 'function calcFinalPrice(int $price, int $discountPercent = 0): int { ... }',
          starter: "<?php\n// Bật strict_types và viết hàm calcFinalPrice tại đây\n",
          php: [
            ['Có thẻ mở <?php và declare(strict_types=1);', '/<\\?php[\\s\\S]*?declare\\s*\\(\\s*strict_types\\s*=\\s*1\\s*\\)\\s*;/', 'Hãy thêm declare(strict_types=1); ngay dưới <?php.'],
            ['Hàm calcFinalPrice khai báo đúng kiểu tham số (int $price, int $discountPercent = 0)', '/function\\s+calcFinalPrice\\s*\\(\\s*int\\s+\\$price\\s*,\\s*int\\s+\\$discountPercent\\s*=\\s*0\\s*\\)/', 'Kiểm tra chữ ký tham số: (int $price, int $discountPercent = 0).'],
            ['Có khai báo kiểu trả về : int cho hàm', '/function\\s+calcFinalPrice\\s*\\([^)]*\\)\\s*:\\s*int\\b/', 'Thêm kiểu trả về : int sau dấu đóng ngoặc tham số.'],
            ['Có câu lệnh return tính giá sau giảm', '/return\\s+[^;]*\\$price[^;]*\\$discountPercent[^;]*;/', 'Hàm cần return giá tính từ $price và $discountPercent.'],
          ],
          solution: `<?php
declare(strict_types=1);

function calcFinalPrice(int $price, int $discountPercent = 0): int
{
    return (int) round($price * (100 - $discountPercent) / 100);
}`,
        },
        {
          id: 'php-match-arrow', file: 'order_helper.php', title: 'Biểu thức match & Arrow Function trong PHP 8', level: 'Vừa', lessons: ['p6', 'p7'],
          brief: 'Sử dụng cú pháp PHP 8 hiện đại: (1) viết hàm statusLabel(string $status): string dùng biểu thức match để dịch trạng thái đơn hàng (paid, pending, cancelled và default); (2) viết hàm paidOrders(array $orders): array dùng array_filter kèm arrow function fn($o) => ...',
          steps: [
            'Hàm statusLabel(string $status): string dùng return match ($status) { ... }; có đủ nhánh \'paid\', \'pending\', \'cancelled\' và default.',
            'Hàm paidOrders(array $orders): array dùng array_filter($orders, fn($o) => $o[\'status\'] === \'paid\').',
          ],
          hint: "return match ($status) { 'paid' => 'Đã thanh toán', 'pending' => 'Chờ xử lý', 'cancelled' => 'Đã huỷ', default => 'Không xác định' };",
          starter: "<?php\ndeclare(strict_types=1);\n\nfunction statusLabel(string $status): string\n{\n    // Dùng biểu thức match của PHP 8\n}\n\nfunction paidOrders(array $orders): array\n{\n    // Dùng array_filter kết hợp arrow function fn()\n}\n",
          php: [
            ['Dùng biểu thức match ($status) thay vì if/switch dài dòng', '/match\\s*\\(\\s*\\$status\\s*\\)\\s*\\{/', 'Hãy dùng cú pháp match ($status) { ... } của PHP 8.'],
            ['match có đủ các nhánh paid, pending, cancelled và default', "/['\"]paid['\"]\\s*=>[\\s\\S]*?['\"]pending['\"]\\s*=>[\\s\\S]*?['\"]cancelled['\"]\\s*=>[\\s\\S]*?\\bdefault\\s*=>/", 'Đảm bảo có nhánh \'paid\', \'pending\', \'cancelled\' và default => ...'],
            ['Dùng array_filter kết hợp Arrow Function fn(...) => ...', '/array_filter\\s*\\(\\s*\\$orders\\s*,\\s*fn\\s*\\(/', 'Hãy dùng array_filter($orders, fn($o) => ...).'],
            ['So sánh nghiêm ngặt === \'paid\' trong arrow function', "/===\\s*['\"]paid['\"]/", 'Trong PHP hiện đại luôn dùng so sánh nghiêm ngặt === \'paid\'.'],
          ],
          solution: `<?php
declare(strict_types=1);

function statusLabel(string $status): string
{
    return match ($status) {
        'paid' => 'Đã thanh toán',
        'pending' => 'Chờ xử lý',
        'cancelled' => 'Đã huỷ',
        default => 'Không xác định',
    };
}

function paidOrders(array $orders): array
{
    return array_filter($orders, fn(array $o): bool => $o['status'] === 'paid');
}`,
        },
      ],
    },

    /* ---------------- 03 · PDO & Bảo mật ---------------- */
    pm3: {
      quiz: [
        { q: 'Vì sao Prepared Statements trong PDO ngăn chặn triệt để lỗi SQL Injection?',
          options: ['Vì nó tự xoá dấu nháy đơn trong chuỗi', 'Vì cấu trúc câu lệnh SQL được biên dịch tách riêng hoàn toàn khỏi dữ liệu tham số truyền vào', 'Vì nó mã hoá toàn bộ database', 'Vì nó chỉ cho phép truy vấn SELECT'],
          answer: 1, explain: 'MySQL nhận cây cú pháp SQL trước, sau đó mới nhận giá trị tham số thuần tuý nên dữ liệu người dùng không bao giờ biến thành lệnh SQL được.' },
        { q: 'Chế độ báo lỗi nào của PDO được khuyên dùng (và là mặc định từ PHP 8.0+) để bắt lỗi bằng try/catch?',
          options: ['PDO::ERRMODE_SILENT', 'PDO::ERRMODE_WARNING', 'PDO::ERRMODE_EXCEPTION', 'PDO::ERRMODE_IGNORE'],
          answer: 2, explain: 'ERRMODE_EXCEPTION ném ra PDOException khi kết nối hoặc truy vấn lỗi, giúp xử lý tập trung và an toàn.' },
        { q: 'Khi in nội dung do người dùng nhập ra giao diện HTML (ví dụ bình luận, họ tên), hàm nào giúp chống lỗ hổng XSS?',
          options: ['md5()', 'htmlspecialchars($str, ENT_QUOTES, "UTF-8")', 'trim()', 'addslashes()'],
          answer: 1, explain: 'htmlspecialchars biến các ký tự <, >, ", \' thành HTML entities an toàn để trình duyệt không thực thi thẻ <script>.' },
        { q: 'Bộ mã (charset) nào nên khai báo trong chuỗi DSN khi kết nối PDO tới MySQL để lưu đầy đủ tiếng Việt và Emoji?',
          options: ['latin1', 'ascii', 'utf8mb4', 'iso-8859-1'],
          answer: 2, explain: 'Trong MySQL, utf8 cũ chỉ hỗ trợ tối đa 3 byte; utf8mb4 mới là chuẩn UTF-8 đầy đủ 4 byte (hỗ trợ cả tiếng Việt lẫn Emoji).' },
        { q: 'Khi chuyển tiền giữa 2 tài khoản (trừ A, cộng B), nếu bước cộng B bị lỗi thì phương thức nào của PDO giúp hoàn tác bước trừ A?',
          options: ['$pdo->undo()', '$pdo->rollBack()', '$pdo->reset()', '$pdo->cancel()'],
          answer: 1, explain: 'Bọc các câu lệnh trong beginTransaction() ... commit(), và gọi rollBack() trong khối catch.' },
      ],
      tasks: [
        {
          id: 'php-pdo-connect', file: 'Database.php', title: 'Khởi tạo kết nối PDO chuẩn utf8mb4', level: 'Dễ', lessons: ['p9', 'p11'],
          brief: 'Viết hàm makePdo(string $host, string $db, string $user, string $pass): PDO tạo kết nối MySQL với charset=utf8mb4, bật ERRMODE_EXCEPTION, FETCH_ASSOC và tắt EMULATE_PREPARES.',
          steps: [
            'Tạo chuỗi $dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4".',
            'Khởi tạo new PDO($dsn, $user, $pass, [ ...options... ]).',
            'Cấu hình PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false.',
          ],
          hint: 'Truyền mảng cấu hình vào tham số thứ 4 của new PDO($dsn, $user, $pass, [...]).',
          starter: "<?php\ndeclare(strict_types=1);\n\nfunction makePdo(string $host, string $db, string $user, string $pass): PDO\n{\n    // Khởi tạo và trả về đối tượng PDO chuẩn\n}\n",
          php: [
            ['Chuỗi DSN dùng mysql: và có charset=utf8mb4', '/mysql:[^\'"]*charset=utf8mb4/i', 'Đừng quên thêm ;charset=utf8mb4 vào chuỗi DSN!'],
            ['Khởi tạo new PDO(...) và trả về kiểu : PDO', '/:\\s*PDO\\b[\\s\\S]*?new\\s+PDO\\s*\\(/', 'Hàm cần có kiểu trả về : PDO và khởi tạo new PDO(...).'],
            ['Bật PDO::ERRMODE_EXCEPTION và PDO::FETCH_ASSOC', '/PDO::ERRMODE_EXCEPTION[\\s\\S]*?PDO::FETCH_ASSOC|PDO::FETCH_ASSOC[\\s\\S]*?PDO::ERRMODE_EXCEPTION/', 'Thêm cấu hình PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION và PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC.'],
            ['Tắt giả lập prepare (PDO::ATTR_EMULATE_PREPARES => false)', '/PDO::ATTR_EMULATE_PREPARES\\s*=>\\s*false/', 'Đặt PDO::ATTR_EMULATE_PREPARES => false để dùng native prepared statements của MySQL.'],
          ],
          solution: `<?php
declare(strict_types=1);

function makePdo(string $host, string $db, string $user, string $pass): PDO
{
    $dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4";
    return new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
}`,
        },
        {
          id: 'php-pdo-sqli', file: 'find_user.php', title: 'Vá lỗ hổng SQL Injection bằng Prepared Statement', level: 'Vừa', lessons: ['p10'],
          brief: 'Đoạn code khởi đầu đang dính lỗi SQL Injection nghiêm trọng vì nối trực tiếp biến $email vào câu lệnh query(). Hãy sửa lại hàm findUserByEmail(PDO $pdo, string $email): ?array dùng prepare() với tham số :email (hoặc ?) và execute().',
          steps: [
            'Xoá bỏ câu $pdo->query(...) nối chuỗi nguy hiểm.',
            'Dùng $stmt = $pdo->prepare("SELECT id, full_name, email FROM users WHERE email = :email LIMIT 1").',
            'Gọi $stmt->execute([\'email\' => $email]) rồi lấy dòng kết quả bằng $stmt->fetch() ?: null.',
          ],
          hint: '$user = $stmt->fetch(); return $user ?: null;',
          starter: "<?php\ndeclare(strict_types=1);\n\nfunction findUserByEmail(PDO $pdo, string $email): ?array\n{\n    // ❌ CODE LỖI BẢO MẬT — Hãy viết lại bằng prepare() + execute()\n    $stmt = $pdo->query(\"SELECT id, full_name, email FROM users WHERE email = '$email'\");\n    return $stmt->fetch() ?: null;\n}\n",
          php: [
            ['Không còn dùng $pdo->query() nối trực tiếp biến $email vào SQL', '!/->\\s*query\\s*\\(|SELECT[^;]*\\$email/i', 'Vẫn còn nối biến $email trực tiếp vào chuỗi SQL! Hãy thay bằng placeholder :email hoặc ?.'],
            ['Sử dụng $pdo->prepare(...) với placeholder (:email hoặc ?)', '/->\\s*prepare\\s*\\(\\s*["\']SELECT\\b[^"\']*(:email|\\?)[^"\']*["\']\\s*\\)/i', 'Dùng $pdo->prepare("SELECT ... WHERE email = :email ...").'],
            ['Truyền dữ liệu an toàn qua $stmt->execute([...])', '/->\\s*execute\\s*\\(\\s*\\[[^\\]]*\\$email[^\\]]*\\]\\s*\\)/', 'Truyền mảng tham số vào $stmt->execute([\'email\' => $email]).'],
            ['Trả về mảng hoặc null (: ?array)', '/:\\s*\\?array\\b[\\s\\S]*?->\\s*fetch\\s*\\(\\s*\\)/', 'Gọi $stmt->fetch() và trả về null khi không tìm thấy.'],
          ],
          solution: `<?php
declare(strict_types=1);

function findUserByEmail(PDO $pdo, string $email): ?array
{
    $stmt = $pdo->prepare(
        'SELECT id, full_name, email FROM users WHERE email = :email LIMIT 1'
    );
    $stmt->execute(['email' => $email]);
    $user = $stmt->fetch();

    return $user ?: null;
}`,
        },
        {
          id: 'php-xss-escape', file: 'escape.php', title: 'Hàm e() chống XSS & Giao dịch Transaction', level: 'Khó', lessons: ['p11', 'p12'],
          brief: 'Viết 2 hàm tiện ích quan trọng: (1) hàm e(string $value): string bọc htmlspecialchars với cờ ENT_QUOTES và UTF-8; (2) hàm transferBalance(PDO $pdo, int $fromId, int $toId, int $amount): void bọc 2 câu UPDATE trong khối Transaction có rollBack() khi lỗi.',
          steps: [
            'Hàm e(string $value): string trả về htmlspecialchars($value, ENT_QUOTES, \'UTF-8\').',
            'Trong transferBalance: gọi $pdo->beginTransaction(), thực thi trừ tiền và cộng tiền bằng prepare/execute, rồi gọi $pdo->commit().',
            'Bắt ngoại lệ catch (Throwable $e): gọi $pdo->rollBack() và throw $e.',
          ],
          hint: 'Dùng try { $pdo->beginTransaction(); ... $pdo->commit(); } catch (Throwable $e) { $pdo->rollBack(); throw $e; }',
          starter: "<?php\ndeclare(strict_types=1);\n\nfunction e(string $value): string\n{\n    // Escape HTML an toàn chống XSS\n}\n\nfunction transferBalance(PDO $pdo, int $fromId, int $toId, int $amount): void\n{\n    // Thực hiện chuyển tiền an toàn trong Transaction\n}\n",
          php: [
            ['Hàm e() sử dụng htmlspecialchars với ENT_QUOTES và UTF-8', "/htmlspecialchars\\s*\\(\\s*\\$value\\s*,\\s*ENT_QUOTES[^)]*['\"]UTF-8['\"]\\s*\\)/i", 'Dùng htmlspecialchars($value, ENT_QUOTES, \'UTF-8\').'],
            ['Mở và chốt giao dịch bằng beginTransaction() và commit()', '/->\\s*beginTransaction\\s*\\(\\s*\\)[\\s\\S]*?->\\s*commit\\s*\\(\\s*\\)/', 'Cần gọi $pdo->beginTransaction() trước khi UPDATE và $pdo->commit() khi hoàn tất.'],
            ['Bắt lỗi try/catch và gọi rollBack() để hoàn tác khi gặp sự cố', '/catch\\s*\\([^)]*\\)\\s*\\{[\\s\\S]*?->\\s*rollBack\\s*\\(\\s*\\)/', 'Trong khối catch (...), hãy gọi $pdo->rollBack() để tránh mất tiền oan!'],
            ['Câu UPDATE dùng prepare/execute (không nối biến trực tiếp)', '/->\\s*prepare\\s*\\(\\s*["\']UPDATE\\b/i', 'Sử dụng $pdo->prepare("UPDATE ...") cho thao tác cập nhật số dư.'],
          ],
          solution: `<?php
declare(strict_types=1);

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

function transferBalance(PDO $pdo, int $fromId, int $toId, int $amount): void
{
    try {
        $pdo->beginTransaction();

        $stmt = $pdo->prepare('UPDATE wallets SET balance = balance - :amt WHERE user_id = :id');
        $stmt->execute(['amt' => $amount, 'id' => $fromId]);

        $stmt2 = $pdo->prepare('UPDATE wallets SET balance = balance + :amt WHERE user_id = :id');
        $stmt2->execute(['amt' => $amount, 'id' => $toId]);

        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }
}`,
        },
      ],
    },

    /* ---------------- 04 · OOP & Composer ---------------- */
    pm4: {
      quiz: [
        { q: 'Tính năng Constructor Property Promotion của PHP 8 giúp rút gọn điều gì?',
          options: ['Tự động tạo bảng trong MySQL', 'Khai báo và gán thuộc tính ngay trong danh sách tham số của __construct (vd: public function __construct(private PDO $db) {})', 'Không cần viết từ khoá class', 'Tự động kế thừa mọi class'],
          answer: 1, explain: 'Không cần lặp lại khai báo thuộc tính và dòng $this->db = $db; giúp class Model/Controller gọn đi một nửa.' },
        { q: 'File nào lưu danh sách các thư viện và cấu hình autoload PSR-4 của dự án PHP?',
          options: ['package.json', 'composer.json', 'php.ini', 'autoload.xml'],
          answer: 1, explain: 'composer.json đóng vai trò tương đương package.json trong hệ sinh thái Node.js.' },
        { q: 'Sau khi cấu hình mục "autoload": { "psr-4": { "App\\\\": "app/" } } trong composer.json, bạn cần chạy lệnh nào để cập nhật bộ nạp lớp?',
          options: ['composer start', 'composer dump-autoload', 'php autoload', 'composer init'],
          answer: 1, explain: 'composer dump-autoload tạo lại bản đồ nạp lớp trong thư mục vendor/autoload.php.' },
        { q: 'Để sử dụng toàn bộ thư viện đã cài qua Composer và PSR-4 autoloading, ở file đầu vào (public/index.php) ta chỉ cần nhúng file nào?',
          options: ['require __DIR__ . "/../vendor/autoload.php";', 'require "composer.json";', 'include_all("app/");', 'use Vendor\\Autoload;'],
          answer: 0, explain: 'Chỉ một dòng require vendor/autoload.php là toàn bộ class của dự án và thư viện ngoài sẽ tự động được nạp khi gọi tới.' },
      ],
      tasks: [
        {
          id: 'php-oop-promotion', file: 'app/Models/ProductRepository.php', title: 'Class PHP 8 với Namespace & Constructor Promotion', level: 'Vừa', lessons: ['p13', 'p14'],
          brief: 'Viết class ProductRepository nằm trong namespace App\\Models, dùng Constructor Property Promotion nhận private PDO $pdo và có phương thức find(int $id): ?array.',
          steps: [
            'Khai báo declare(strict_types=1); và namespace App\\Models; kèm use PDO;.',
            'Trong class ProductRepository, dùng public function __construct(private PDO $pdo) {}.',
            'Viết phương thức public function find(int $id): ?array dùng $this->pdo->prepare(...) để tìm sản phẩm theo id.',
          ],
          hint: 'public function __construct(private PDO $pdo) {}',
          starter: "<?php\ndeclare(strict_types=1);\n\n// Khai báo namespace App\\Models và class ProductRepository\n",
          php: [
            ['Khai báo đúng namespace App\\Models;', '/namespace\\s+App\\\\Models\\s*;/', 'Thêm dòng namespace App\\Models; ở đầu file.'],
            ['Sử dụng Constructor Property Promotion (private/readonly PDO $pdo trong __construct)', '/function\\s+__construct\\s*\\(\\s*(private|protected|public|readonly)[\\s\\w]*\\bPDO\\s+\\$pdo\\s*\\)/', ' Khai báo trực tiếp private PDO $pdo bên trong ngoặc của __construct(...).'],
            ['Có phương thức public function find(int $id): ?array', '/public\\s+function\\s+find\\s*\\(\\s*int\\s+\\$id\\s*\\)\\s*:\\s*\\?array/', 'Kiểm tra chữ ký public function find(int $id): ?array.'],
            ['Truy vấn an toàn bằng $this->pdo->prepare(...)', '/\\$this->pdo->prepare\\s*\\(/', 'Dùng $this->pdo->prepare(...) và execute([...]).'],
          ],
          solution: `<?php
declare(strict_types=1);

namespace App\\Models;

use PDO;

class ProductRepository
{
    public function __construct(private PDO $pdo)
    {
    }

    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM products WHERE id = :id LIMIT 1');
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();

        return $row ?: null;
    }
}`,
        },
        {
          id: 'php-composer-setup', file: 'composer.json', title: 'Khởi tạo dự án với Composer & PSR-4 trên máy', level: 'Dễ', lessons: ['p15'],
          brief: 'Thực hành khởi tạo dự án chuẩn hiện đại trên máy tính của bạn bằng Laragon/Terminal.',
          steps: [
            'Tạo thư mục dự án, chạy composer init hoặc tạo file composer.json.',
            'Cấu hình "autoload": { "psr-4": { "App\\\\": "app/" } } và cài gói vlucas/phpdotenv.',
            'Thêm vendor/ và .env vào file .gitignore.',
            'Chạy composer dump-autoload và nhúng vendor/autoload.php trong public/index.php.',
          ],
          hint: 'Chạy: composer require vlucas/phpdotenv',
          starter: '{\n  "autoload": {\n    "psr-4": {\n      "App\\\\": "app/"\n    }\n  }\n}\n',
          solution: `// composer.json
{
  "name": "hung/php-mvc-app",
  "require": {
    "php": "^8.2",
    "vlucas/phpdotenv": "^5.6"
  },
  "autoload": {
    "psr-4": {
      "App\\\\": "app/"
    }
  }
}

// Lệnh chạy trong terminal:
// composer install
// composer dump-autoload`,
        },
      ],
    },

    /* ---------------- 05 · Tự dựng MVC ---------------- */
    pm5: {
      quiz: [
        { q: 'Trong dự án PHP MVC chuẩn, thư mục gốc của Web Server (Document Root trên Apache/Nginx/Laragon) nên trỏ vào đâu?',
          options: ['Thư mục gốc chứa cả .env và vendor/', 'Thư mục public/ (chỉ chứa index.php và tài nguyên tĩnh CSS/JS/ảnh)', 'Thư mục app/Controllers/', 'Thư mục views/'],
          answer: 1, explain: 'Trỏ Document Root vào public/ giúp người ngoài không bao giờ tải trực tiếp được file .env, composer.json hay mã nguồn trong app/.' },
        { q: 'Vai trò của Front Controller (file public/index.php) trong mô hình MVC là gì?',
          options: ['Chứa toàn bộ giao diện HTML của website', 'Là điểm vào duy nhất nhận mọi HTTP Request, nạp autoload/config rồi chuyển cho Router điều phối', 'Lưu trữ cơ sở dữ liệu', 'Chỉ dùng để hiển thị trang lỗi 404'],
          answer: 1, explain: 'Nhờ Rewrite URL (.htaccess hoặc Nginx try_files), mọi đường dẫn đều đi qua public/index.php để kiểm soát tập trung.' },
        { q: 'Trong mô hình MVC, đoạn code kiểm tra dữ liệu hợp lệ và gọi Model lấy danh sách sản phẩm rồi truyền sang View nằm ở đâu?',
          options: ['Trong file View (.php chứa HTML)', 'Trong Controller', 'Trong file .htaccess', 'Trong composer.json'],
          answer: 1, explain: 'Controller nhận Request, điều phối dữ liệu từ Model và chọn View để trả kết quả; View chỉ hiển thị dữ liệu.' },
        { q: 'Khi lấy đường dẫn từ $_SERVER["REQUEST_URI"] để khớp Route (ví dụ "/products?page=2"), ta nên dùng hàm nào để tách lấy riêng phần path "/products"?',
          options: ['parse_url($uri, PHP_URL_PATH)', 'explode("a", $uri)', 'md5($uri)', ' htmlspecialchars($uri)'],
          answer: 0, explain: 'parse_url($uri, PHP_URL_PATH) bóc sạch phần query string (?page=2) chỉ giữ lại đường dẫn "/products".' },
      ],
      tasks: [
        {
          id: 'php-mvc-router', file: 'app/Core/Router.php', title: 'Xây dựng class Router hỗ trợ GET & POST', level: 'Vừa', lessons: ['p16', 'p19'],
          brief: 'Viết class Router trong namespace App\\Core có các phương thức get(string $path, callable|array $handler), post(string $path, callable|array $handler) và dispatch(string $method, string $uri) tách path bằng parse_url(..., PHP_URL_PATH) và trả mã 404 khi không khớp.',
          steps: [
            'Lưu danh sách route vào thuộc tính private array $routes = [].',
            'Phương thức get() đăng ký cho method GET, post() đăng ký cho method POST.',
            'Trong dispatch(string $method, string $uri): lấy $path = parse_url($uri, PHP_URL_PATH) ?: \'/\'; nếu không tìm thấy route thì gọi http_response_code(404).',
          ],
          hint: '$this->routes[\'GET\'][$path] = $handler;',
          starter: "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Core;\n\nclass Router\n{\n    private array $routes = [];\n\n    // Viết phương thức get(), post() và dispatch()\n}\n",
          php: [
            ['Có đủ 2 phương thức đăng ký route get(...) và post(...)', '/function\\s+get\\s*\\([\\s\\S]*?function\\s+post\\s*\\(|function\\s+post\\s*\\([\\s\\S]*?function\\s+get\\s*\\(/', 'Cần định nghĩa cả hai phương thức public function get(...) và public function post(...).'],
            ['Có phương thức dispatch(string $method, string $uri)', '/function\\s+dispatch\\s*\\(\\s*string\\s+\\$method\\s*,\\s*string\\s+\\$uri\\s*\\)/', 'Khai báo public function dispatch(string $method, string $uri).'],
            ['Tách đường dẫn sạch bằng parse_url(..., PHP_URL_PATH)', '/parse_url\\s*\\(\\s*\\$uri\\s*,\\s*PHP_URL_PATH\\s*\\)/', 'Dùng parse_url($uri, PHP_URL_PATH) để bỏ phần ?query=... khỏi URI.'],
            ['Trả mã lỗi 404 bằng http_response_code(404) khi route không tồn tại', '/http_response_code\\s*\\(\\s*404\\s*\\)/', 'Gọi http_response_code(404) khi không tìm thấy route khớp.'],
          ],
          solution: `<?php
declare(strict_types=1);

namespace App\\Core;

class Router
{
    private array $routes = [];

    public function get(string $path, callable|array $handler): void
    {
        $this->routes['GET'][$path] = $handler;
    }

    public function post(string $path, callable|array $handler): void
    {
        $this->routes['POST'][$path] = $handler;
    }

    public function dispatch(string $method, string $uri): mixed
    {
        $path = parse_url($uri, PHP_URL_PATH) ?: '/';
        $handler = $this->routes[strtoupper($method)][$path] ?? null;

        if (!$handler) {
            http_response_code(404);
            return '404 Not Found';
        }

        if (is_array($handler)) {
            [$class, $action] = $handler;
            return (new $class())->{$action}();
        }

        return $handler();
    }
}`,
        },
        {
          id: 'php-mvc-project', file: 'public/index.php', title: 'Dựng bộ khung Mini-MVC kết nối MySQL', level: 'Khó', lessons: ['p17', 'p18', 'p20'],
          brief: 'Kết hợp kiến thức từ chuỗi MVC của Hoàng An Unicode và Laracasts để dựng một website quản lý sản phẩm chạy thực tế trên Laragon.',
          steps: [
            'Tổ chức thư mục: public/index.php, app/Core (Router, Database, Controller), app/Controllers, app/Models, views/layouts.',
            'Trỏ Virtual Host trên Laragon vào thư mục public/.',
            'Xây dựng trang Danh sách sản phẩm và Chi tiết sản phẩm đọc dữ liệu thật từ MySQL qua PDO.',
            'Tách Master Layout dùng chung header/footer và escape dữ liệu bằng hàm e().',
          ],
          hint: 'Trong Laragon: Menu → Apache → sites-enabled để kiểm tra DocumentRoot đã trỏ tới .../public chưa.',
          starter: "<?php\nrequire __DIR__ . '/../vendor/autoload.php';\n// Điểm vào Front Controller của bạn\n",
          solution: `// public/index.php
<?php
declare(strict_types=1);

require __DIR__ . '/../vendor/autoload.php';

use App\\Core\\Router;
use App\\Controllers\\ProductController;

$router = new Router();
$router->get('/', [ProductController::class, 'index']);
$router->get('/products/show', [ProductController::class, 'show']);

echo $router->dispatch($_SERVER['REQUEST_METHOD'], $_SERVER['REQUEST_URI']);`,
        },
      ],
    },

    /* ---------------- 06 · Xác thực & Session ---------------- */
    pm6: {
      quiz: [
        { q: 'Hàm nào là chuẩn hiện đại trong PHP 8 để băm mật khẩu người dùng trước khi lưu vào MySQL?',
          options: ['md5($password)', 'sha1($password)', 'password_hash($password, PASSWORD_DEFAULT)', 'base64_encode($password)'],
          answer: 2, explain: 'password_hash tự động sinh muối (salt) ngẫu nhiên an toàn và dùng thuật toán Bcrypt/Argon2 chống dò mật khẩu.' },
        { q: 'Cột password trong bảng users của MySQL nên đặt kiểu dữ liệu nào để lưu chuỗi trả về từ password_hash()?',
          options: ['CHAR(32)', 'VARCHAR(255)', 'INT', 'VARCHAR(20)'],
          answer: 1, explain: 'Bcrypt hiện dài 60 ký tự nhưng tài liệu PHP khuyên dùng VARCHAR(255) để tương thích các thuật toán mới hơn của PASSWORD_DEFAULT.' },
        { q: 'Ngay sau khi người dùng đăng nhập thành công, tại sao cần gọi session_regenerate_id(true)?',
          options: ['Để xoá toàn bộ dữ liệu trong MySQL', 'Để đổi Session ID mới, chống tấn công chiếm quyền phiên (Session Fixation)', 'Để tăng tốc độ truy vấn SQL', 'Để tự động gửi email'],
          answer: 1, explain: 'Đổi Session ID ngay khi đăng nhập khiến kẻ tấn công dù biết Session ID cũ cũng không chiếm được phiên đã xác thực.' },
        { q: 'Khi kiểm tra mật khẩu lúc đăng nhập, cách làm nào là ĐÚNG?',
          options: ['password_hash($input) === $user["password"]', 'password_verify($input, $user["password"])', 'md5($input) == $user["password"]', 'decrypt($user["password"]) === $input'],
          answer: 1, explain: 'Mỗi lần gọi password_hash sẽ sinh salt mới nên chuỗi hash luôn khác nhau; bắt buộc phải kiểm tra bằng password_verify().' },
      ],
      tasks: [
        {
          id: 'php-auth-password', file: 'app/Services/AuthService.php', title: 'Đăng ký & Đăng nhập chuẩn password_hash', level: 'Vừa', lessons: ['p21', 'p22', 'p23'],
          brief: 'Viết 2 hàm: (1) hashUserPassword(string $plain): string dùng password_hash với PASSWORD_DEFAULT hoặc PASSWORD_BCRYPT; (2) attemptLogin(PDO $pdo, string $email, string $plain): bool tìm user bằng Prepared Statement, kiểm tra bằng password_verify và gọi session_regenerate_id(true) khi đúng.',
          steps: [
            'Tuyệt đối không dùng md5() hay sha1().',
            'hashUserPassword trả về password_hash($plain, PASSWORD_DEFAULT).',
            'Trong attemptLogin: tìm user theo email bằng $pdo->prepare(...), kiểm tra password_verify($plain, $user[\'password\']).',
            'Nếu khớp: gọi session_regenerate_id(true), lưu $_SESSION[\'user_id\'] = $user[\'id\'] và return true; ngược lại return false.',
          ],
          hint: "if (!$user || !password_verify($plain, $user['password'])) { return false; }",
          starter: "<?php\ndeclare(strict_types=1);\n\nfunction hashUserPassword(string $plain): string\n{\n    \n}\n\nfunction attemptLogin(PDO $pdo, string $email, string $plain): bool\n{\n    \n}\n",
          php: [
            ['Không sử dụng thuật toán cũ md5() hoặc sha1()', '!/\\b(md5|sha1)\\s*\\(/i', 'Tuyệt đối không dùng md5() hay sha1() để băm mật khẩu!'],
            ['Sử dụng password_hash(..., PASSWORD_DEFAULT | PASSWORD_BCRYPT)', '/password_hash\\s*\\(\\s*\\$plain\\s*,\\s*PASSWORD_(DEFAULT|BCRYPT|ARGON2I|ARGON2ID)\\s*\\)/', 'Dùng password_hash($plain, PASSWORD_DEFAULT).'],
            ['Kiểm tra mật khẩu đăng nhập bằng password_verify(...)', '/password_verify\\s*\\(\\s*\\$plain\\s*,/', 'Dùng password_verify($plain, $user[\'password\']) để đối chiếu mật khẩu.'],
            ['Đổi Session ID bằng session_regenerate_id(true) chống Session Fixation', '/session_regenerate_id\\s*\\(\\s*true\\s*\\)/', 'Gọi session_regenerate_id(true) ngay khi xác thực mật khẩu thành công!'],
          ],
          solution: `<?php
declare(strict_types=1);

function hashUserPassword(string $plain): string
{
    return password_hash($plain, PASSWORD_DEFAULT);
}

function attemptLogin(PDO $pdo, string $email, string $plain): bool
{
    $stmt = $pdo->prepare('SELECT id, password FROM users WHERE email = :email LIMIT 1');
    $stmt->execute(['email' => $email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($plain, $user['password'])) {
        return false;
    }

    session_regenerate_id(true);
    $_SESSION['user_id'] = $user['id'];
    return true;
}`,
        },
      ],
    },

    /* ---------------- 07 · Laravel hiện đại ---------------- */
    pm7: {
      quiz: [
        { q: 'Trong Blade Template của Laravel, cú pháp {{ $title }} khác {!! $title !!} ở điểm nào?',
          options: ['{{ $title }} tự động gọi htmlspecialchars() để chống XSS, còn {!! $title !!} in HTML thô không escape', 'Không khác nhau', '{!! $title !!} an toàn hơn {{ $title }}', '{{ $title }} chỉ dùng cho số'],
          answer: 0, explain: 'Luôn mặc định dùng {{ $var }}; chỉ dùng {!! $html !!} khi nội dung HTML đã được lọc sạch (sanitize).' },
        { q: 'Mọi form POST/PUT/PATCH/DELETE trong Laravel đều bắt buộc có chỉ thị Blade nào để không bị lỗi 419 Page Expired?',
          options: ['@auth', '@csrf', '@guest', '@vite'],
          answer: 1, explain: '@csrf sinh ra thẻ input ẩn chứa CSRF token giúp ngăn chặn tấn công giả mạo yêu cầu từ trang web khác.' },
        { q: 'Lệnh Artisan nào chạy toàn bộ các file Migration mới để tạo bảng trong MySQL?',
          options: ['php artisan db:create', 'php artisan migrate', 'php artisan make:table', 'php artisan sql:run'],
          answer: 1, explain: 'php artisan migrate thực thi phương thức up() của các migration chưa chạy.' },
        { q: 'Khi dùng Eloquent ORM để lấy danh sách bài viết kèm thông tin tác giả ($post->author), phương thức nào giúp tránh lỗi hiệu năng N+1 Query?',
          options: ['Post::all()', 'Post::with("author")->latest()->paginate(10)', 'Post::find(1)', 'Post::raw()'],
          answer: 1, explain: 'Eager Loading bằng with("author") gộp truy vấn lấy tác giả chỉ trong 2 câu SQL thay vì hàng chục câu SQL lặp lại.' },
        { q: 'Thuộc tính $fillable trên một Eloquent Model dùng để bảo vệ ứng dụng khỏi lỗ hổng nào?',
          options: ['SQL Injection', 'Mass Assignment (gán hàng loạt các cột nhạy cảm như is_admin từ dữ liệu form)', 'XSS', 'CSRF'],
          answer: 1, explain: 'Chỉ những cột liệt kê trong $fillable mới được phép gán hàng loạt khi gọi Model::create($validated).' },
      ],
      tasks: [
        {
          id: 'lrv-controller-store', file: 'app/Http/Controllers/ProductController.php', title: 'Validate & Tạo bản ghi chuẩn trong Laravel Controller', level: 'Vừa', lessons: ['p25', 'p26', 'p27'],
          brief: 'Viết phương thức store(Request $request) trong ProductController của Laravel: kiểm tra dữ liệu bằng $request->validate([...]) cho name (required, min:3) và price (required, integer, min:0), lưu bằng Product::create($validated) và chuyển hướng redirect("/products").',
          steps: [
            'Gọi $validated = $request->validate([ \'name\' => ..., \'price\' => ... ]).',
            'Tạo bản ghi qua Eloquent: Product::create($validated).',
            'Trả về return redirect(\'/products\').',
          ],
          hint: "$validated = $request->validate(['name' => ['required', 'min:3'], 'price' => ['required', 'integer', 'min:0']]);",
          starter: "<?php\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Models\\Product;\nuse Illuminate\\Http\\Request;\n\nclass ProductController extends Controller\n{\n    public function store(Request $request)\n    {\n        // Validate dữ liệu, tạo Product và redirect\n    }\n}\n",
          php: [
            ['Sử dụng $request->validate([...]) cho cả name và price', "/\\$request->validate\\s*\\(\\s*\\[[\\s\\S]*?['\"]name['\"][\\s\\S]*?['\"]price['\"][\\s\\S]*?\\]\\s*\\)/", 'Gọi $request->validate([\'name\' => ..., \'price\' => ...]).'],
            ['Có quy tắc required trong validate', '/required/', 'Đảm bảo cả name và price đều có quy tắc required.'],
            ['Tạo bản ghi bằng Product::create($validated)', '/Product::create\\s*\\(\\s*\\$\\w+\\s*\\)/', 'Truyền mảng dữ liệu đã validate vào Product::create($validated) (không truyền $request->all()!).'],
            ['Chuyển hướng sau khi lưu bằng return redirect(...)', '/return\\s+redirect\\s*\\(|return\\s+to_route\\s*\\(/', 'Trả về return redirect(\'/products\'); sau khi tạo thành công.'],
          ],
          solution: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Product;
use Illuminate\\Http\\Request;

class ProductController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:3', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
        ]);

        Product::create($validated);

        return redirect('/products');
    }
}`,
        },
        {
          id: 'lrv-crud-project', file: 'routes/web.php', title: 'Dự án cuối khóa: Ứng dụng Quản lý Sản phẩm / Việc làm với Laravel & MySQL', level: 'Khó', lessons: ['p24', 'p26', 'p27'],
          brief: 'Xây dựng ứng dụng hoàn chỉnh bằng Laravel + MySQL để tổng kết toàn bộ lộ trình PHP hiện đại và đưa vào CV.',
          steps: [
            'Khởi tạo dự án bằng composer create-project laravel/laravel ten-du-an, cấu hình MySQL trong file .env.',
            'Tạo Migration & Model cho categories và products (có khoá ngoại foreignId(\'category_id\')->constrained() và index).',
            'Xây dựng đủ CRUD (Danh sách có phân trang paginate() + Eager Loading with(\'category\'), Thêm, Sửa, Xoá có @csrf và @method).',
            'Tích hợp Đăng ký / Đăng nhập và chặn route quản trị bằng middleware(\'auth\').',
          ],
          hint: 'Chạy php artisan make:model Product -mcr để tạo cùng lúc Model, Migration và Resource Controller.',
          starter: "<?php\nuse Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\ProductController;\n\nRoute::resource('products', ProductController::class)->middleware('auth');\n",
          solution: `// routes/web.php
<?php

use App\\Http\\Controllers\\ProductController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/', [ProductController::class, 'index'])->name('home');

Route::middleware('auth')->group(function () {
    Route::resource('products', ProductController::class)->except(['index', 'show']);
});

Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');`,
        },
      ],
    },
  };
})();
