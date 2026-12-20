/* =========================================================
   KHÓA HỌC 5: CLAUDE AI TRAINING — TỰ ĐỘNG HÓA VỚI CLAUDE COWORK
   Giảng viên: TS. Lại Tuấn Dũng (Dũng Lại Lập Trình)
   Nguồn: Thư mục Google Drive "Khóa Học Claude AI Training Dũng Lại Lập Trình"
   - 4 chặng · 4 buổi video chuyên sâu (~7.6 GB) + Tài liệu tóm tắt Word (.docx)
   - 4 bộ trắc nghiệm (20 câu) + 7 bài tập thực hành thiết kế Prompt XML,
     Project Instructions, Scheduled Workflow & Bảo mật dữ liệu (chấm tự động)
   ========================================================= */
(function () {
  const v = (id, mb, label = 'Bài giảng') => ({ id, mb, label });
  const dlink = (title, id, site = 'Tài liệu Drive') => ({
    title,
    url: `https://drive.google.com/file/d/${id}/view`,
    site,
  });
  const wlink = (title, url, site) => ({ title, url, site });

  window.CLAUDE_COURSE = {
    id: 'claude-ai',
    badge: 'AI',
    hue: 16,
    title: 'Claude AI & Cowork Automation',
    shortTitle: 'Claude AI · Cowork',
    subtitle: 'Dũng Lại Lập Trình · 4 chặng · Tự động hóa công việc với AI',
    driveFolder: 'https://drive.google.com/drive/folders/1vNrCq7iUM4zV8cWNA5xl9i-KA1-GIKGB',
    homeUrl: 'https://drive.google.com/drive/folders/1vNrCq7iUM4zV8cWNA5xl9i-KA1-GIKGB',
    homeUrlTitle: 'Thư mục Google Drive gốc · Claude AI Training',
    homeUrlSub: '4 video bài giảng & Tài liệu tóm tắt Dũng Lại Lập Trình (.docx)',

    modules: [
      /* ---------------- CHẶNG 01 ---------------- */
      {
        id: 'cm1', hue: 16, title: 'Hệ sinh thái Claude: Chat, Cowork & Code',
        desc: 'Phân biệt rõ 3 mảnh ghép Chat (hỏi đáp), Cowork (nhân sự làm việc đa bước) và Code (xây hệ thống) để chọn đúng công cụ.',
        lessons: [
          {
            n: 'c1', num: 1, title: 'Mở đầu · Tổng quan 3 công cụ cốt lõi trong Claude',
            tags: ['Claude Chat', 'Claude Cowork', 'Claude Code'],
            desc: 'Hiểu bức tranh toàn cảnh của hệ sinh thái Claude: khi nào dùng Chat để brainstorm nhanh, khi nào dùng Cowork thao tác trực tiếp trên file/email/trình duyệt và khi nào dùng Code để dựng phần mềm.',
            videos: [
              v('1ifu6fEwLCJdoqzGwTHkd8iMvTX_cm6cu', 286, 'Tổng quan 3 công cụ Claude'),
            ],
            links: [
              dlink('Tóm tắt cốt lõi: Tài Liệu Dũng Lại Lập Trình.docx', '1oLLM_b5wtGPggRf_t_HuJzDiRGwLcl5E', 'Word DOCX'),
              wlink('Trang chủ & Tải ứng dụng Claude Desktop', 'https://claude.ai/download', 'Claude.ai'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 02 ---------------- */
      {
        id: 'cm2', hue: 34, title: 'Tư duy Phòng ban AI, Context/Memory & Thiết lập Cowork',
        desc: 'Chuyển từ tư duy "hỏi chatbot" sang "giao việc cho nhân sự": quản lý Context, Memory, tối ưu Token và tổ chức Project.',
        lessons: [
          {
            n: 'c2', num: 2, title: 'Buổi 1 · Nền tảng AI Automation, Context vs Memory & Tổ chức Project',
            tags: ['AI Mindset', 'Context & Memory', 'Projects', 'Prompting'],
            desc: 'Buổi học nền tảng (19/04/2026): cách giao việc rõ đầu vào – quy trình – đầu ra, phân tách dữ liệu lớn (Folder) với quy tắc cốt lõi (Memory/Instructions), yêu cầu AI preview trước khi chạy hàng loạt và so sánh Cowork với n8n/Make.',
            videos: [
              v('1DMu0fy_CKc0CyAQfsyYeeDjUzHyODgPr', 2338, 'Buổi 1 · 19/04/2026'),
            ],
            links: [
              dlink('Đọc kèm: Tài Liệu Dũng Lại Lập Trình.docx (Tổng quan Buổi 1)', '1oLLM_b5wtGPggRf_t_HuJzDiRGwLcl5E', 'Word DOCX'),
              wlink('Hướng dẫn Prompt Engineering chính thức từ Anthropic (XML Tags)', 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', 'Anthropic Docs'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 03 ---------------- */
      {
        id: 'cm3', hue: 202, title: 'Cowork Chuyên sâu, Kết nối Đa nền tảng & Lên lịch Tự động',
        desc: 'Kết nối Claude Cowork với File máy tính, Gmail, Google Drive, Calendar, Chrome; thiết lập Scheduled Tasks và giao việc từ xa.',
        lessons: [
          {
            n: 'c3', num: 3, title: 'Buổi 2 · Kết nối File/Email/Chrome, Scheduled Tasks & Giao việc từ xa',
            tags: ['Connectors', 'Scheduled Tasks', 'Chrome', 'Gmail & Drive'],
            desc: 'Buổi học chuyên sâu (26/04/2026): biến Claude thành trợ lý "có tay chân" đọc file cục bộ, soạn bản nháp email chờ duyệt, thao tác trên trình duyệt Chrome, lên lịch tự động chạy theo giờ/ngày và điều khiển từ điện thoại.',
            videos: [
              v('1AQyismd0Yi-6QXytsYA5EkCvKRUgunUk', 2686, 'Buổi 2 · 26/04/2026'),
            ],
            links: [
              wlink('Model Context Protocol (MCP) – Chuẩn kết nối công cụ của Claude', 'https://modelcontextprotocol.io/introduction', 'MCP Docs'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 04 ---------------- */
      {
        id: 'cm4', hue: 156, title: 'Xử lý Excel/Word/PDF, Bảo mật Dữ liệu & Xây dựng Workflow riêng',
        desc: 'Khai thác Claude xử lý tài liệu nặng về số liệu, nắm quy tắc vàng bảo mật dữ liệu nhạy cảm và hoàn thiện quy trình tự động hóa cá nhân.',
        lessons: [
          {
            n: 'c4', num: 4, title: 'Buổi 3 · Xử lý Tài liệu chuyên sâu, Bảo mật AI & Case Study thực tế',
            tags: ['Excel & PDF', 'Data Security', 'Custom Workflow', 'Case Study'],
            desc: 'Buổi tổng kết thực chiến (02/05/2026): trích xuất – tổng hợp – tạo báo cáo Excel/Word/PDF tự động, nguyên tắc thử nghiệm trên bản copy, giới hạn bảo mật khi làm việc với dữ liệu công ty và phân tích các Case Study thành công.',
            videos: [
              v('1pHiCBIGF5uGsKpk9OxtVf_EFgsIvO2WB', 2324, 'Buổi 3 · 02/05/2026'),
            ],
            links: [
              dlink('Tài liệu tổng hợp khóa học (.docx)', '1oLLM_b5wtGPggRf_t_HuJzDiRGwLcl5E', 'Word DOCX'),
            ],
          },
        ],
      },
    ],

    resources: [
      { id: '1oLLM_b5wtGPggRf_t_HuJzDiRGwLcl5E', name: 'Tài Liệu Dũng Lại Lập Trình.docx', title: 'Tài liệu tóm tắt Tư duy & Hệ thống Claude Cowork', module: 'cm2', also: ['cm1'] },
      { url: 'https://claude.ai/download', name: 'claude.ai/download', title: 'Tải Claude Desktop (macOS & Windows)', module: 'cm1' },
      { url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', name: 'docs.anthropic.com', title: 'Cẩm nang Prompt Engineering chuẩn Anthropic', module: 'cm2' },
      { url: 'https://modelcontextprotocol.io/introduction', name: 'modelcontextprotocol.io', title: 'Chuẩn kết nối dữ liệu & công cụ MCP cho Claude', module: 'cm3' },
    ],
  };

  /* =========================================================
     TRẮC NGHIỆM & BÀI TẬP THIẾT KẾ PROMPT / WORKFLOW CLAUDE COWORK
     - prompt: Trình kiểm tra cấu trúc Prompt XML, Project Instructions & Quy tắc an toàn AI
     ========================================================= */
  window.CLAUDE_EXERCISES = {
    /* ---------------- 01 · Tổng quan 3 công cụ ---------------- */
    cm1: {
      quiz: [
        { q: 'Theo hệ sinh thái 3 thành phần của Claude được giới thiệu trong khóa học, vai trò chính xác của Chat – Cowork – Code lần lượt là gì?',
          options: [
            'Chat = hỏi đáp & lên ý tưởng nhanh · Cowork = nhân sự thao tác trực tiếp trên file/email/web đa bước · Code = xây dựng phần mềm & hệ thống phức tạp',
            'Cả 3 công cụ giống hệt nhau, chỉ khác màu giao diện',
            'Cowork chỉ dùng để trò chuyện bằng giọng nói',
            'Chat dùng để sửa trực tiếp file Excel trong ổ cứng mà không cần cấp quyền',
          ],
          answer: 0, explain: 'Nhớ công thức ngắn gọn trong tài liệu: Chat = hỏi, Cowork = làm việc thay bạn trên hệ thống, Code = xây hệ thống.' },
        { q: 'Khi nào bạn nên chọn Claude Cowork thay vì các công cụ Automation truyền thống như n8n hoặc Make?',
          options: [
            'Khi công việc cần sự linh hoạt, dữ liệu đầu vào thay đổi theo từng ngày, cần suy luận ngữ cảnh và không muốn tốn công dựng luồng cố định',
            'Khi quy trình cố định 100% không đổi, lặp lại hàng nghìn lần mỗi đêm mà không cần người bật máy',
            'Khi không có kết nối Internet',
            'Khi chỉ cần cộng hai con số cố định trong 1 ô Excel',
          ],
          answer: 0, explain: 'Cowork giống một "nhân viên thông minh" xử lý việc linh hoạt hằng ngày; còn n8n/Make giống "robot dây chuyền" cho quy trình cố định 100%.' },
        { q: 'Điểm đột phá biến Claude Cowork từ "AI trả lời" thành "AI làm việc" là gì?',
          options: [
            'Khả năng kết nối và thao tác trực tiếp với file trên máy tính, Google Drive, Gmail, Calendar và trình duyệt Chrome theo chuỗi hành động nhiều bước',
            'Trả lời tin nhắn ngắn hơn 10 từ',
            'Tự động tắt máy tính của người dùng',
            'Chỉ đọc được file văn bản .txt dưới 1 KB',
          ],
          answer: 0, explain: 'Cowork vừa đọc được ngữ cảnh thực tế từ hệ thống của bạn vừa tạo file báo cáo, soạn nháp email và thao tác web đa bước.' },
        { q: 'Tư duy cốt lõi quan trọng nhất khi học khóa Claude AI Training là gì?',
          options: [
            'Học cách tư duy phân rã công việc và giao việc cho AI như quản lý một nhân sự thật, biết rõ khi nào nên và không nên dùng AI',
            'Thuộc lòng vị trí từng nút bấm vì giao diện không bao giờ thay đổi',
            'Giao toàn bộ dữ liệu mật khẩu ngân hàng cho AI tự quyết định',
            'Bắt AI tự đoán ý mà không cần mô tả đầu vào hay đầu ra',
          ],
          answer: 0, explain: 'Công cụ liên tục cập nhật, nhưng tư duy quản trị, kiểm soát rủi ro và giao việc rõ ràng cho AI là kỹ năng bền vững nhất.' },
      ],
      tasks: [
        {
          id: 'ai-tool-routing', file: 'phan-cong-ai.md', title: 'Bản phân công công cụ: Chat vs Cowork vs Code vs n8n', level: 'Dễ', lessons: ['c1'],
          brief: 'Viết bản thiết kế phân bổ 4 nhóm tác vụ thực tế vào đúng công cụ bằng các thẻ cấu trúc <chat>, <cowork>, <code> và <automation>: (1) <chat> cho việc hỏi đáp / brainstorm ý tưởng; (2) <cowork> cho việc đọc thư mục file, tổng hợp báo cáo Excel/Word hoặc soạn nháp email linh hoạt; (3) <code> cho việc xây dựng ứng dụng web / script xử lý hệ thống; (4) <automation> (n8n/Make) cho quy trình lặp lại cố định 100% chạy tự động.',
          steps: [
            'Tạo đủ 4 khối thẻ <chat>...</chat>, <cowork>...</cowork>, <code>...</code> và <automation>...</automation>.',
            'Trong <cowork>, nêu rõ tác vụ đa bước có thao tác với file/thư mục hoặc email/trình duyệt.',
            'Trong <automation>, ghi rõ đặc trưng quy trình cố định / lặp lại (n8n hoặc Make).',
          ],
          hint: 'Mỗi thẻ viết 1–2 dòng mô tả đúng loại công việc thực tế của bạn phù hợp với công cụ đó.',
          starter: "<!-- Phân bổ đúng công việc cho từng công cụ trong hệ sinh thái AI -->\n<chat>\n  \n</chat>\n\n<cowork>\n  \n</cowork>\n\n<code>\n  \n</code>\n\n<automation>\n  \n</automation>\n",
          prompt: [
            ['Có đủ 4 khối phân công <chat>, <cowork>, <code> và <automation>', '/<chat>[\\s\\S]+?<\\/chat>[\\s\\S]*?<cowork>[\\s\\S]+?<\\/cowork>[\\s\\S]*?<code>[\\s\\S]+?<\\/code>[\\s\\S]*?<automation>[\\s\\S]+?<\\/automation>/i', 'Hãy giữ đủ 4 cặp thẻ đóng mở <chat>, <cowork>, <code>, <automation>.'],
            ['Khối <cowork> mô tả tác vụ thao tác file/báo cáo/email/web đa bước', '/<cowork>[\\s\\S]*?(file|thư mục|folder|excel|word|pdf|email|gmail|drive|báo cáo|chrome)[\\s\\S]*?<\\/cowork>/i', 'Trong <cowork>, hãy nêu ví dụ công việc thao tác với file, báo cáo, email hoặc trình duyệt.'],
            ['Khối <automation> nêu rõ quy trình cố định / lặp lại (n8n, Make, tự chạy)', '/<automation>[\\s\\S]*?(cố định|lặp lại|n8n|make|tự động|dây chuyền|webhook)[\\s\\S]*?<\\/automation>/i', 'Trong <automation>, hãy nêu rõ đặc điểm quy trình cố định lặp lại (như n8n/Make).'],
          ],
          solution: `<chat>
  Brainstorm 10 tiêu đề bài viết và dàn ý thuyết trình nhanh cùng AI.
</chat>

<cowork>
  Đọc các file báo cáo PDF/Excel trong thư mục /BaoCaoTuan, tổng hợp số liệu ra file Word tóm tắt và soạn bản nháp email trên Gmail để tôi duyệt.
</cowork>

<code>
  Xây dựng trang web quản lý học tập cá nhân và viết script kiểm thử tự động.
</code>

<automation>
  Dùng n8n chạy quy trình cố định lặp lại 100%: mỗi khi có đơn hàng mới từ form webhook thì tự ghi thêm 1 dòng vào Google Sheets.
</automation>`,
        },
      ],
    },

    /* ---------------- 02 · Tư duy Phòng ban AI, Context/Memory ---------------- */
    cm2: {
      quiz: [
        { q: 'Theo nguyên tắc tổ chức Context & Memory trong Buổi 1, bạn nên phân bổ dữ liệu lớn và thông tin cốt lõi như thế nào?',
          options: [
            'Dữ liệu lớn (báo cáo, bảng biểu, tài liệu dài) để trong Folder riêng; thông tin cốt lõi & quy tắc quan trọng lưu vào Memory / Instructions',
            'Nhồi toàn bộ hàng trăm trang tài liệu vào ô Memory',
            'Bắt AI quét toàn bộ ổ đĩa C:\\ ở mỗi câu hỏi',
            'Xoá hết Memory sau mỗi câu trả lời',
          ],
          answer: 0, explain: 'Tách dữ liệu lớn ra Folder và chỉ giữ quy tắc cốt lõi trong Memory giúp tiết kiệm Token, tăng tốc độ và giữ AI luôn bám sát quy chuẩn.' },
        { q: 'So sánh hai câu lệnh giao việc: (A) "Xử lý giúp tôi đống tài liệu này" và (B) "Đọc các file .xlsx trong thư mục ./DoanhThu_T4 → lọc các đơn hàng bị hoàn trả → xuất bảng tổng hợp ra ./BaoCao_HoanTra.xlsx, cho tôi xem preview 5 dòng đầu trước". Vì sao (B) vượt trội?',
          options: [
            'Vì (B) chỉ định rõ phạm vi file (tiết kiệm token), nêu rõ luồng xử lý từng bước, định dạng file đầu ra và có bước preview kiểm soát chất lượng',
            'Vì (B) dài hơn nên AI bắt buộc chạy chậm hơn',
            'Vì AI không hiểu tiếng Việt ngắn',
            'Không có sự khác biệt về kết quả',
          ],
          answer: 0, explain: 'Giao việc cho Cowork giống giao việc cho nhân viên mới: rõ nguồn dữ liệu, rõ quy trình lọc, rõ đầu ra và có bước duyệt mẫu (preview).' },
        { q: 'Vì sao mỗi mảng công việc (ví dụ: Kế toán, Marketing, Học tập) nên được tách thành một Project riêng trong Claude?',
          options: [
            'Để mỗi Project có bộ Instructions (quy tắc), Memory (trí nhớ) và Folder dữ liệu độc lập — không bị lẫn ngữ cảnh và xây dựng được như các "phòng ban AI" chuyên biệt',
            'Vì Claude chỉ cho phép hỏi tối đa 3 câu trong một Project',
            'Để tăng dung lượng ổ cứng máy tính',
            'Vì không tách Project thì không gõ được tiếng Việt',
          ],
          answer: 0, explain: 'Mỗi Project đóng vai trò một "phòng ban AI" có quy trình và kho tài liệu riêng, tránh nhiễu chéo giữa các mảng việc.' },
        { q: 'Để tiết kiệm hạn mức tài nguyên (Token) và tránh lỗi làm sai trên diện rộng khi xử lý 200 file bằng Claude Cowork, quy trình chuẩn nhất là gì?',
          options: [
            'Chỉ định đúng thư mục con cần đọc, yêu cầu AI chạy thử và preview kết quả trên 1–2 file mẫu để bạn duyệt trước khi cho chạy hàng loạt',
            'Cho AI quét toàn bộ máy tính và sửa đè trực tiếp cả 200 file gốc ngay lập tức',
            'Mở 200 cửa sổ chat cùng lúc',
            'Không kiểm tra lại kết quả đầu ra',
          ],
          answer: 0, explain: 'Chỉ định đúng folder + Preview mẫu trước khi chạy hàng loạt vừa tiết kiệm token vừa ngăn chặn rủi ro hỏng hàng loạt file.' },
        { q: 'Khi viết Prompt phức tạp cho Claude, việc bọc từng phần bằng thẻ cấu trúc như <context>, <steps>, <constraints>, <output_format> mang lại tác dụng gì?',
          options: [
            'Giúp Claude phân biệt rạch ròi đâu là dữ liệu nền, đâu là quy trình thực hiện và đâu là giới hạn cấm vi phạm, giảm thiểu hiểu nhầm chỉ dẫn',
            'Biến câu lệnh thành trang web HTML',
            'Bắt buộc phải có trình biên dịch C++ mới chạy được',
            'Chỉ dùng để trang trí cho đẹp mắt',
          ],
          answer: 0, explain: 'Claude được huấn luyện đặc biệt tối ưu với các thẻ XML giúp tách bạch dữ liệu và mệnh lệnh cực kỳ chính xác.' },
      ],
      tasks: [
        {
          id: 'ai-xml-delegation', file: 'giao-viec-cowork.xml', title: 'Viết Prompt giao việc chuẩn XML cho Claude Cowork', level: 'Dễ', lessons: ['c2'],
          brief: 'Thay thế câu lệnh mơ hồ "Tổng hợp báo cáo giúp tôi" bằng một Prompt chuẩn XML gồm 4 thẻ: <role> (vai trò của AI), <input> (chỉ định rõ đường dẫn thư mục/file cụ thể, không quét toàn máy), <steps> (ít nhất 3 bước đánh số 1, 2, 3 theo luồng Đọc → Xử lý/Lọc → Xuất kết quả), và <guardrails> (yêu cầu cho xem trước preview/bản nháp trước khi xuất hoặc chạy hàng loạt).',
          steps: [
            'Khai báo <role>...</role> xác định vai trò chuyên môn.',
            'Khai báo <input>...</input> nêu đường dẫn thư mục hoặc tên file cụ thể (ví dụ ./Data_Thang4/ hoặc *.xlsx).',
            'Khai báo <steps>...</steps> có đánh số thứ tự 1., 2., 3. rõ ràng.',
            'Khai báo <guardrails>...</guardrails> bắt buộc có bước preview / xem trước / duyệt mẫu.',
          ],
          hint: 'Trong <guardrails>, nhớ ghi rõ: "Hiển thị preview 5 dòng đầu để tôi duyệt trước khi tạo file cuối cùng".',
          starter: "<role>\n  \n</role>\n\n<input>\n  \n</input>\n\n<steps>\n  1. \n  2. \n  3. \n</steps>\n\n<guardrails>\n  \n</guardrails>\n",
          prompt: [
            ['Có đầy đủ 4 khối thẻ XML: <role>, <input>, <steps> và <guardrails>', '/<role>[\\s\\S]{10,}?<\\/role>[\\s\\S]*?<input>[\\s\\S]{10,}?<\\/input>[\\s\\S]*?<steps>[\\s\\S]{20,}?<\\/steps>[\\s\\S]*?<guardrails>[\\s\\S]{10,}?<\\/guardrails>/i', 'Hãy điền nội dung đầy đủ cho cả 4 thẻ <role>, <input>, <steps>, <guardrails>.'],
            ['Thẻ <input> chỉ định rõ đường dẫn thư mục hoặc tên/đuôi file cụ thể (tiết kiệm token)', '/<input>[\\s\\S]*?(\\/|\\\\|\\.(xlsx|csv|pdf|docx|md|txt|json)|thư mục|folder)[\\s\\S]*?<\\/input>/i', 'Trong <input>, hãy chỉ định rõ đường dẫn thư mục hoặc định dạng file (vd: ./DoanhThu/*.xlsx).'],
            ['Thẻ <steps> chia quy trình rõ ràng thành tối thiểu 3 bước đánh số (1, 2, 3)', '/<steps>[\\s\\S]*?1\\.[\\s\\S]+?2\\.[\\s\\S]+?3\\.[\\s\\S]+?<\\/steps>/', 'Trong <steps>, hãy đánh số rõ ít nhất 3 bước: 1. Đọc... 2. Lọc/Phân tích... 3. Xuất...'],
            ['Thẻ <guardrails> có yêu cầu Preview / xem trước / duyệt mẫu trước khi chạy hàng loạt', '/<guardrails>[\\s\\S]*?(preview|xem trước|duyệt|bản nháp|mẫu)[\\s\\S]*?<\\/guardrails>/i', 'Trong <guardrails>, hãy yêu cầu AI cho xem trước (preview / duyệt mẫu) trước khi ghi file hàng loạt.'],
          ],
          solution: `<role>
  Bạn là Chuyên viên Phân tích Dữ liệu Kinh doanh cẩn thận và chính xác.
</role>

<input>
  Chỉ đọc các file bảng tính *.xlsx nằm trong thư mục ./BaoCao_BanHang_T4/ (không quét các thư mục khác trên máy).
</input>

<steps>
  1. Đọc danh sách đơn hàng từ các file Excel trong thư mục đầu vào và chuẩn hoá cột Ngày, Mã sản phẩm, Doanh thu, Trạng thái.
  2. Lọc riêng các đơn có Trạng thái = "Hoàn thành" và tính tổng doanh thu theo từng nhóm sản phẩm, sắp xếp giảm dần.
  3. Xuất bảng tổng hợp ra file mới ./KetQua/TongHop_T4.xlsx kèm 3 nhận xét ngắn về mặt hàng bán chạy nhất.
</steps>

<guardrails>
  Không chỉnh sửa hay ghi đè lên các file gốc. Hãy hiển thị preview bảng tổng hợp 5 dòng đầu tiên trên khung chat để tôi duyệt trước khi xuất file Excel cuối cùng.
</guardrails>`,
        },
        {
          id: 'ai-project-setup', file: 'project-blueprint.md', title: 'Thiết kế Phòng ban AI: Tách chuẩn Instructions, Memory & Folder', level: 'Vừa', lessons: ['c2'],
          brief: 'Thiết kế cấu trúc một Project chuyên biệt trong Claude tuân thủ đúng nguyên tắc của Buổi 1 với 3 mục: ## Instructions (quy tắc làm việc, văn phong, định dạng đầu ra), ## Memory (thông tin cốt lõi ngắn gọn luôn cần nhớ), và ## Folder Data (danh sách các tài liệu/file dữ liệu lớn đặt trong thư mục, kèm quy tắc không sửa trực tiếp bản gốc).',
          steps: [
            'Viết mục ## Instructions quy định vai trò, văn phong và quy trình kiểm tra trước khi trả kết quả.',
            'Viết mục ## Memory lưu các thông số cốt lõi ngắn gọn (tên dự án, đối tượng, quy ước cố định).',
            'Viết mục ## Folder Data mô tả cấu trúc thư mục chứa dữ liệu lớn (vd: /Input_Raw, /Output_Drafts) và nguyên tắc bảo toàn file gốc.',
          ],
          hint: 'Nhớ nguyên tắc vàng: Dữ liệu lớn → để trong Folder Data; Thông tin & quy tắc cốt lõi → lưu vào Instructions / Memory.',
          starter: "# Thiết kế Project Claude Cowork\n\n## Instructions\n- \n\n## Memory\n- \n\n## Folder Data\n- \n",
          prompt: [
            ['Có đủ 3 phần tiêu đề: ## Instructions, ## Memory và ## Folder Data', '/##\\s*Instructions[\\s\\S]{25,}?##\\s*Memory[\\s\\S]{20,}?##\\s*Folder Data[\\s\\S]{25,}/i', 'Đảm bảo có đủ 3 mục ## Instructions, ## Memory và ## Folder Data với nội dung chi tiết.'],
            ['Mục Folder Data phân tách rõ nơi chứa dữ liệu/file và nơi xuất kết quả (hoặc bản copy)', '/##\\s*Folder Data[\\s\\S]*?(\\/|thư mục|folder|input|output|copy|bản sao|gốc)/i', 'Trong ## Folder Data, hãy quy định rõ thư mục chứa dữ liệu đầu vào và thư mục xuất bản nháp/kết quả.'],
            ['Mục Instructions có quy tắc kiểm soát chất lượng (preview / xác nhận / không tự ý xoá hoặc gửi)', '/##\\s*Instructions[\\s\\S]*?(preview|duyệt|xác nhận|không tự ý|bản nháp|kiểm tra)[\\s\\S]*?##\\s*Memory/i', 'Trong ## Instructions, hãy thêm quy tắc yêu cầu AI hỏi xác nhận / preview trước các hành động quan trọng.'],
          ],
          solution: `# Thiết kế Project: Trợ lý Quản lý Khóa học & Tài liệu

## Instructions
- Luôn trình bày ngắn gọn bằng tiếng Việt rõ ràng, có gạch đầu dòng và bảng so sánh khi tổng hợp.
- Trước khi tạo hoặc đổi tên hàng loạt file, luôn hiển thị danh sách preview để tôi xác nhận.
- Tuyệt đối không tự ý xoá file gốc hoặc gửi email khi chưa được duyệt.

## Memory
- Người dùng: Hùng – Lập trình viên Fullstack (Node.js, PHP/Laravel, React, DSA).
- Mục tiêu học tập: 60 phút mỗi ngày, ưu tiên bài tập thực hành có kiểm chứng.

## Folder Data
- ./TaiLieu_Goc/: chứa các slide PDF, PPTX và đề bài nặng (chỉ đọc, không chỉnh sửa trực tiếp).
- ./GhiChu_TongHop/: nơi Claude Cowork xuất file tóm tắt Markdown và bảng kế hoạch ôn tập.`,
        },
      ],
    },

    /* ---------------- 03 · Kết nối đa nền tảng & Scheduled Tasks ---------------- */
    cm3: {
      quiz: [
        { q: 'Khi kết nối Claude Cowork với Gmail để hỗ trợ xử lý thư từ công việc, cách thiết lập nào vừa tiết kiệm thời gian vừa AN TOÀN nhất?',
          options: [
            'Yêu cầu Claude đọc, phân loại email quan trọng và tạo Bản nháp (Draft) phản hồi để bạn kiểm tra rồi tự bấm gửi',
            'Cho phép Claude tự động trả lời và gửi đi mọi email trong hộp thư đến mà không cần hỏi lại',
            'Yêu cầu Claude xoá vĩnh viễn mọi email dài quá 200 từ',
            'Chia sẻ mật khẩu Gmail dạng văn bản thuần lên mạng xã hội',
          ],
          answer: 0, explain: 'Giữ bước duyệt của con người (Human-in-the-loop) bằng chế độ tạo Draft giúp bạn tiết kiệm 90% thời gian soạn thảo mà không bao giờ sợ AI gửi nhầm thông tin.' },
        { q: 'Lưu ý kỹ thuật quan trọng nào cần nhớ khi thiết lập các tác vụ lên lịch tự động (Scheduled Tasks) chạy bằng Claude Cowork trên máy tính cá nhân?',
          options: [
            'Máy tính cần đang bật (không tắt nguồn / ngủ đông) và ứng dụng Claude Desktop đang chạy, có kết nối mạng tại thời điểm lịch hẹn kích hoạt',
            'Máy tính tắt nguồn rút điện thì Cowork cục bộ vẫn tự đọc được ổ cứng trong máy',
            'Scheduled Tasks chỉ chạy được vào ngày Chủ nhật',
            'Không thể dừng hoặc sửa lịch sau khi đã tạo',
          ],
          answer: 0, explain: 'Vì Cowork thao tác trực tiếp trên môi trường máy tính của bạn, máy cần đang hoạt động khi đến giờ hẹn.' },
        { q: 'Khi cho phép Claude thao tác trên trình duyệt Chrome (đọc trang web, điền biểu mẫu, tra cứu thông tin), rủi ro nào cần đề phòng nhất?',
          options: [
            'Nguy cơ Prompt Injection từ nội dung trang web lạ đánh lừa AI thực hiện thao tác ngoài ý muốn trên các tab đã đăng nhập (ngân hàng, thanh toán, quản trị)',
            'Làm màn hình đổi sang đen trắng',
            'Làm hỏng chuột máy tính',
            'Không có bất kỳ rủi ro nào',
          ],
          answer: 0, explain: 'Chỉ cho AI thao tác trên các trang tin cậy cần thiết, tách biệt khỏi các phiên đăng nhập tài chính/nhạy cảm và luôn yêu cầu dừng lại xác nhận trước bước Thanh toán / Xoá / Gửi.' },
        { q: 'Một tác vụ Scheduled Task buổi sáng (ví dụ 7:30 mỗi ngày) được thiết kế tốt nên có đầu ra như thế nào?',
          options: [
            'Một bản tóm tắt ngắn gọn theo mẫu cố định: Việc ưu tiên hôm nay từ Calendar, các Email cần phản hồi gấp (kèm link/draft) và các đầu việc tồn đọng',
            'Sao chép nguyên văn 100 email quảng cáo dài hàng chục trang không phân loại',
            'Tự động đồng ý mọi lời mời họp trùng giờ nhau',
            'Không ghi lại thời gian hay nguồn dữ liệu',
          ],
          answer: 0, explain: 'Đầu ra ngắn gọn, phân nhóm theo mức độ ưu tiên giúp bạn nắm bắt toàn bộ ngày làm việc chỉ trong 2 phút đọc.' },
      ],
      tasks: [
        {
          id: 'ai-scheduled-briefing', file: 'scheduled-morning-task.md', title: 'Thiết kế Scheduled Task: Bản tin điều hành công việc mỗi sáng', level: 'Vừa', lessons: ['c3'],
          brief: 'Thiết kế đặc tả cho một tác vụ định kỳ chạy mỗi sáng trên Claude Cowork gồm 4 khối: <schedule> (thời gian chạy lặp lại rõ ràng), <sources> (kết nối tối thiểu 2 nguồn như Gmail, Google Calendar, Drive hoặc thư mục việc cần làm), <workflow> (lọc thông tin quan trọng & phân nhóm ưu tiên), và <safety> (chỉ tạo bản nháp Draft email, không tự ý gửi thư hay xoá sự kiện lịch).',
          steps: [
            'Khai báo <schedule> nêu rõ khung giờ và tần suất chạy (ví dụ: 07:30 hằng ngày từ Thứ 2 – Thứ 7).',
            'Khai báo <sources> chỉ định rõ các nguồn dữ liệu được đọc (Gmail 24h gần nhất, Google Calendar hôm nay...).',
            'Khai báo <workflow> nêu cách lọc bỏ thư rác/quảng cáo và định dạng bản tóm tắt đầu ra.',
            'Khai báo <safety> khoá chặt quyền: chỉ tạo Draft, không tự gửi email, không tự xoá/sửa lịch.',
          ],
          hint: 'Luôn giới hạn phạm vi thời gian (ví dụ "email chưa đọc trong 24 giờ qua") trong <sources> để tác vụ chạy nhanh và tốn ít token.',
          starter: "<schedule>\n  \n</schedule>\n\n<sources>\n  \n</sources>\n\n<workflow>\n  \n</workflow>\n\n<safety>\n  \n</safety>\n",
          prompt: [
            ['Có đủ 4 khối đặc tả <schedule>, <sources>, <workflow> và <safety>', '/<schedule>[\\s\\S]{6,}?<\\/schedule>[\\s\\S]*?<sources>[\\s\\S]{15,}?<\\/sources>[\\s\\S]*?<workflow>[\\s\\S]{25,}?<\\/workflow>[\\s\\S]*?<safety>[\\s\\S]{15,}?<\\/safety>/i', 'Điền đầy đủ nội dung cho cả 4 khối <schedule>, <sources>, <workflow> và <safety>.'],
            ['Khối <schedule> xác định rõ giờ chạy hoặc tần suất định kỳ', '/<schedule>[\\s\\S]*?(\\d{1,2}[:h]\\d{0,2}|hằng ngày|mỗi sáng|mỗi ngày|thứ|cron|daily)[\\s\\S]*?<\\/schedule>/i', 'Trong <schedule>, hãy ghi rõ giờ chạy và tần suất (ví dụ: 07:30 mỗi sáng Thứ 2 đến Thứ 7).'],
            ['Khối <sources> kết nối rõ nguồn dữ liệu (Gmail/Email, Calendar/Lịch, Drive hoặc Folder)', '/<sources>[\\s\\S]*?(gmail|email|calendar|lịch|drive|folder|thư mục)[\\s\\S]*?<\\/sources>/i', 'Trong <sources>, chỉ định rõ nguồn dữ liệu như Gmail (24h qua) và Google Calendar hôm nay.'],
            ['Khối <safety> đảm bảo chỉ tạo bản nháp (Draft) và không tự ý gửi/xoá', '/<safety>[\\s\\S]*?(draft|bản nháp|nháp)[\\s\\S]*?(không tự|không gửi|chờ duyệt|xác nhận)[\\s\\S]*?<\\/safety>/i', 'Trong <safety>, hãy quy định rõ: chỉ tạo bản nháp (Draft) và tuyệt đối không tự ý gửi email hay xoá lịch khi chưa duyệt.'],
          ],
          solution: `<schedule>
  Chạy tự động lúc 07:30 mỗi sáng từ Thứ 2 đến Thứ 7.
</schedule>

<sources>
  - Gmail: chỉ đọc các email chưa đọc trong 24 giờ gần nhất (bỏ qua tab Quảng cáo/Promotions).
  - Google Calendar: danh sách sự kiện và lịch họp trong ngày hôm nay.
  - Thư mục ./CongViec/Todo.md trên máy tính.
</sources>

<workflow>
  1. Liệt kê lịch họp hôm nay theo thứ tự thời gian và cảnh báo nếu có 2 lịch bị trùng giờ.
  2. Phân loại email quan trọng cần phản hồi trong ngày, tóm tắt tối đa 2 dòng mỗi email và soạn sẵn bản nháp trả lời lịch sự.
  3. Lưu bản tổng hợp sáng ra file ./CongViec/Briefing_HomNay.md với 3 việc ưu tiên cao nhất.
</workflow>

<safety>
  Chỉ lưu phản hồi email dưới dạng bản nháp (Draft) trong Gmail để chờ duyệt; tuyệt đối không tự ý bấm gửi email và không tự xoá hay từ chối lịch họp.
</safety>`,
        },
        {
          id: 'ai-cowork-setup-practice', file: 'cowork-checklist.md', title: 'Thực hành thiết lập Claude Cowork trên máy của bạn', level: 'Dễ', lessons: ['c2', 'c3'],
          brief: 'Thực hành trực tiếp trên máy tính cá nhân của bạn theo hướng dẫn trong Buổi 1 & Buổi 2.',
          steps: [
            'Cài đặt ứng dụng Claude Desktop và tạo 1 thư mục thử nghiệm riêng (ví dụ D:\\Claude_Sandbox) chỉ chứa các file bản sao.',
            'Tạo 1 Project đầu tiên với bộ Instructions + Memory rõ ràng cho nhu cầu học tập hoặc công việc của bạn.',
            'Giao thử 1 tác vụ đa bước: đọc tài liệu trong thư mục Sandbox → tóm tắt và xuất ra một file báo cáo mới sau khi bạn duyệt preview.',
          ],
          hint: 'Luôn bắt đầu với thư mục Sandbox riêng biệt để làm chủ hoàn toàn phạm vi truy cập file của Cowork.',
          starter: '# Ghi chú lại Project đầu tiên bạn đã dựng trên Claude Cowork\n',
          solution: `1. Tạo thư mục D:\\Claude_Sandbox\\Input và D:\\Claude_Sandbox\\Output.
2. Mở Claude Desktop → tạo Project mới → điền Instructions yêu cầu luôn preview trước khi ghi file.
3. Chạy thử tác vụ tổng hợp ghi chú học tập và kiểm tra file xuất ra tại thư mục Output.`,
        },
      ],
    },

    /* ---------------- 04 · Xử lý Excel/PDF, Bảo mật & Workflow riêng ---------------- */
    cm4: {
      quiz: [
        { q: 'Nguyên tắc an toàn SỐ 1 được nhấn mạnh trước khi cho Claude Cowork chỉnh sửa, gộp hoặc làm sạch các file Excel / Word dữ liệu thật là gì?',
          options: [
            'Luôn tạo bản sao (copy / backup) hoặc cho AI đọc từ thư mục gốc nhưng chỉ xuất kết quả sang một file/thư mục mới, tuyệt đối không sửa đè trực tiếp lên bản gốc duy nhất',
            'Xoá bản gốc trước khi chạy cho nhẹ máy',
            'Tắt chế độ tự lưu của Excel',
            'Đổi đuôi mọi file .xlsx thành .mp4',
          ],
          answer: 0, explain: 'Làm việc trên bản copy hoặc xuất ra file mới đảm bảo bạn luôn đối chiếu được với số liệu gốc và khôi phục tức thì nếu cần.' },
        { q: 'Khi nhờ AI tổng hợp số liệu tài chính, doanh thu từ nhiều file Excel và PDF, cách làm nào giúp ngăn chặn sai số do "ảo giác AI" (Hallucination)?',
          options: [
            'Yêu cầu AI dùng công thức Excel (SUM, SUMIFS, XLOOKUP) hoặc chạy script tính toán minh bạch, đồng thời kiểm tra chéo dòng Tổng cộng (Grand Total) với số liệu gốc',
            'Tin tưởng tuyệt đối 100% vào con số AI tự nhẩm bằng văn bản mà không cần công thức',
            'Xoá hết các cột số lẻ',
            'Không bao giờ mở file kết quả ra xem lại',
          ],
          answer: 0, explain: 'Với bài toán tính toán số học chính xác trên bảng lớn, bắt buộc dùng công thức Excel hoặc script kiểm chứng thay vì để mô hình ngôn ngữ tự cộng nhẩm.' },
        { q: 'Đối với các tệp chứa dữ liệu nhạy cảm (CMND/CCCD, mật khẩu, khoá API `.env`, danh sách lương mật của công ty), nguyên tắc bảo mật đúng đắn là gì?',
          options: [
            'Không cấp quyền cho AI đọc thư mục chứa bí mật/khoá `.env`; ẩn danh hoá hoặc che (redact) các cột định danh nhạy cảm trước khi đưa vào xử lý nếu chưa có chính sách bảo mật doanh nghiệp',
            'Đưa toàn bộ file `.env` và mật khẩu vào Memory của mọi Project',
            'Đăng công khai lên diễn đàn nhờ kiểm tra hộ',
            'Nén ZIP không mật khẩu là AI không đọc được',
          ],
          answer: 0, explain: 'Kiểm soát chặt ranh giới dữ liệu (Data Boundary) là kỹ năng bắt buộc khi ứng dụng AI vào môi trường thực tế.' },
        { q: 'Một Workflow tự động hóa cá nhân thành công ở cuối khóa học cần đạt được tiêu chí nào?',
          options: [
            'Giải quyết đúng một việc tốn thời gian lặp lại hằng tuần của chính bạn, có đầu vào – bước xử lý – bước duyệt kiểm soát rõ ràng và đo được thời gian tiết kiệm thực tế',
            'Càng phức tạp, nối càng nhiều công cụ không dùng tới càng tốt',
            'Không ai kiểm tra được kết quả đúng hay sai',
            'Chỉ chạy được đúng 1 lần duy nhất',
          ],
          answer: 0, explain: 'Bắt đầu từ quy trình thực tế tốn nhiều thời gian nhất của bạn, chuẩn hoá gọn gàng rồi mới nhân rộng sang các đầu việc khác.' },
      ],
      tasks: [
        {
          id: 'ai-excel-safe-workflow', file: 'excel-safe-audit.xml', title: 'Thiết kế Quy trình xử lý Excel/PDF An toàn & Chống sai lệch số liệu', level: 'Khó', lessons: ['c4'],
          brief: 'Viết Prompt đặc tả quy trình cho Claude Cowork đối soát dữ liệu từ bảng tính Excel & hoá đơn PDF gồm 4 khối: <data_scope> (làm việc trên bản sao hoặc chỉ đọc thư mục gốc và ghi ra file mới), <privacy> (loại bỏ/ẩn thông tin nhạy cảm như mật khẩu, số CCCD, tài khoản ngân hàng), <calculation> (bắt buộc giữ công thức Excel như SUM/SUMIFS hoặc bước đối chiếu tổng kiểm tra chéo), và <verification> (xuất bảng đối chiếu các dòng chênh lệch để con người duyệt cuối).',
          steps: [
            'Khai báo <data_scope> quy định không ghi đè file gốc (chỉ đọc hoặc thao tác trên bản copy và xuất file mới).',
            'Khai báo <privacy> yêu cầu che/bỏ qua các trường dữ liệu nhạy cảm.',
            'Khai báo <calculation> yêu cầu dùng công thức Excel (SUM, SUMIFS...) thay vì cộng nhẩm thủ công.',
            'Khai báo <verification> yêu cầu báo cáo kiểm tra chéo tổng tiền và liệt kê các dòng bất thường để duyệt.',
          ],
          hint: 'Nhấn mạnh trong <calculation>: "Ghi trực tiếp công thức =SUM(...) / =SUMIFS(...) vào ô tổng để tôi kiểm chứng được trên Excel".',
          starter: "<data_scope>\n  \n</data_scope>\n\n<privacy>\n  \n</privacy>\n\n<calculation>\n  \n</calculation>\n\n<verification>\n  \n</verification>\n",
          prompt: [
            ['Có đủ 4 khối bảo vệ: <data_scope>, <privacy>, <calculation> và <verification>', '/<data_scope>[\\s\\S]{12,}?<\\/data_scope>[\\s\\S]*?<privacy>[\\s\\S]{12,}?<\\/privacy>[\\s\\S]*?<calculation>[\\s\\S]{15,}?<\\/calculation>[\\s\\S]*?<verification>[\\s\\S]{15,}?<\\/verification>/i', 'Hãy hoàn thiện nội dung cho cả 4 khối <data_scope>, <privacy>, <calculation>, <verification>.'],
            ['<data_scope> bảo toàn file gốc (dùng bản sao/copy hoặc chỉ đọc rồi xuất sang file mới)', '/<data_scope>[\\s\\S]*?(copy|bản sao|backup|không ghi đè|không sửa file gốc|file mới)[\\s\\S]*?<\\/data_scope>/i', 'Trong <data_scope>, hãy ghi rõ nguyên tắc làm việc trên bản copy hoặc không ghi đè file gốc.'],
            ['<privacy> có quy tắc che/loại bỏ dữ liệu nhạy cảm (CCCD, mật khẩu, STK, SĐT, nhạy cảm...)', '/<privacy>[\\s\\S]*?(nhạy cảm|cccd|cmnd|mật khẩu|tài khoản|số điện thoại|ẩn|che|redact|bỏ qua)[\\s\\S]*?<\\/privacy>/i', 'Trong <privacy>, hãy chỉ định che hoặc loại bỏ các trường thông tin cá nhân/nhạy cảm.'],
            ['<calculation> yêu cầu dùng công thức Excel (SUM/SUMIF/XLOOKUP) hoặc đối chiếu tổng chính xác', '/<calculation>[\\s\\S]*?(công thức|sum|sumif|xlookup|vlookup|script|kiểm tra tổng)[\\s\\S]*?<\\/calculation>/i', 'Trong <calculation>, yêu cầu tạo công thức Excel (như SUM, SUMIFS) để tránh sai số cộng nhẩm.'],
          ],
          solution: `<data_scope>
  Chỉ đọc dữ liệu từ thư mục ./HoaDon_Goc/ (tuyệt đối không sửa hay ghi đè file gốc). Mọi thao tác làm sạch thực hiện trên bản sao và xuất kết quả sang file mới ./BaoCao/DoiSoat_T5.xlsx.
</data_scope>

<privacy>
  Tự động che (redact) số CCCD, số tài khoản ngân hàng chi tiết và thông tin nhạy cảm của khách hàng trước khi đưa vào báo cáo tổng hợp.
</privacy>

<calculation>
  Không tự cộng nhẩm bằng văn bản: bắt buộc nhúng trực tiếp công thức Excel (=SUM, =SUMIFS) vào các dòng tổng kết để đảm bảo chính xác 100% và dễ kiểm toán.
</calculation>

<verification>
  Đối chiếu chéo tổng tiền trên file Excel với tổng tiền trích xuất từ các file PDF hoá đơn; tách riêng các dòng chênh lệch sang sheet "CanKiemTra" và hiển thị tóm tắt để tôi duyệt cuối.
</verification>`,
        },
        {
          id: 'ai-personal-workflow-capstone', file: 'my-workflow.md', title: 'Dự án cuối khóa: Xây dựng 1 Quy trình Tự động hóa cho riêng bạn', level: 'Vừa', lessons: ['c1', 'c2', 'c3', 'c4'],
          brief: 'Áp dụng trọn bộ kiến thức 3 buổi của TS. Dũng Lại để tự động hóa một công việc thực tế tốn thời gian nhất của bạn.',
          steps: [
            'Chọn 1 quy trình cụ thể bạn làm hằng tuần (ví dụ: tổng hợp tài liệu học tập, lọc CV/email, đối soát chi tiêu Excel, chuẩn bị nội dung báo cáo).',
            'Thiết lập Project riêng trên Claude gồm Instructions, Memory và cấu trúc thư mục Input / Output rõ ràng.',
            'Viết Prompt chuẩn XML có bước Preview và chạy thực tế trên bản sao dữ liệu để đo thời gian tiết kiệm được.',
          ],
          hint: 'Lưu lại mẫu Prompt tốt nhất của bạn ngay trong khung soạn thảo bên cạnh hoặc mục Ghi chú của trang web để tái sử dụng lâu dài!',
          starter: '# Quy trình Claude Cowork thực tế của tôi\n\n- Tên quy trình:\n- Đầu vào:\n- Các bước tự động:\n- Bước kiểm duyệt an toàn:\n',
          solution: `# Quy trình: Tự động tổng hợp Sổ tay Ôn tập Lập trình cuối tuần
- Đầu vào: Thư mục ./GhiChu_Tuan/ chứa các file .md và bài tập code làm trong tuần.
- Các bước tự động:
  1. Đọc toàn bộ ghi chú mới trong tuần.
  2. Nhóm kiến thức theo chủ đề (DSA, Front-end, PHP/MySQL, Node.js) và rút ra 10 câu hỏi tự kiểm tra các lỗi hay sai.
  3. Preview danh sách câu hỏi trên màn hình chat để duyệt.
  4. Xuất file ./OnTap/DeCuong_Tuan.md hoàn chỉnh.`,
        },
      ],
    },
  };
})();
