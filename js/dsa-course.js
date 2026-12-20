/* =========================================================
   KHÓA HỌC 3: CẤU TRÚC DỮ LIỆU & GIẢI THUẬT (28TECH)
   Nguồn: Thư mục Google Drive "01. DSA- CẤU TRÚC DỮ LIỆU VÀ GIẢI THUẬT (28 TECH)"
   - 26 buổi học (gộp đủ 28 video Bài giảng + 26 video Trợ giảng chữa bài = 54 video)
   - Đính kèm trực tiếp toàn bộ Slide PDF (3_slide + CTDL) và File Bài Tập (FileBaiTap)
   - 8 bộ trắc nghiệm (40 câu) + 16 bài tập cài đặt thuật toán chấm tự động trên trình duyệt
   ========================================================= */
(function () {
  const v = (id, mb, label = 'Bài giảng') => ({ id, mb, label });
  const dlink = (title, id, kind = 'Slide PDF') => ({
    title,
    url: `https://drive.google.com/file/d/${id}/view`,
    site: kind,
  });

  window.DSA_COURSE = {
    id: 'dsa-28tech',
    badge: 'DSA',
    hue: 28,
    title: 'Cấu trúc dữ liệu & Giải thuật',
    shortTitle: 'DSA · 28Tech',
    subtitle: '28Tech · 8 chặng · 26 buổi (54 video) · Slide & Bài tập',
    driveFolder: 'https://drive.google.com/drive/folders/1XW5JzYWYOKvolqA4AAiIikfQCDK2Vaqu',
    homeUrl: 'https://drive.google.com/drive/folders/1XW5JzYWYOKvolqA4AAiIikfQCDK2Vaqu',
    homeUrlTitle: 'Thư mục Google Drive gốc · DSA 28Tech',
    homeUrlSub: 'Đầy đủ Bài giảng, Trợ giảng, 3_slide và FileBaiTap',

    modules: [
      /* ---------------- CHẶNG 01 ---------------- */
      {
        id: 'dm1', hue: 28, title: 'Độ phức tạp, Lý thuyết số & STL (Vector, Set, Map)',
        desc: 'Đánh giá độ phức tạp Big-O, số học cơ bản và làm chủ các cấu trúc STL cốt lõi: Vector, Set, Map.',
        lessons: [
          {
            n: 'd1', num: 1, title: 'Buổi 1 · Độ phức tạp thuật toán, Hàm & Lý thuyết số',
            tags: ['Big-O', 'Number Theory', 'C++'],
            desc: 'Cách ước lượng thời gian chạy tránh TLE khi nộp bài Online Judge, các hệ đếm và bài toán lý thuyết số nền tảng.',
            videos: [
              v('1RFepQ1gKz2lAccywB7qI4WMPPH-Pra58', 216, 'Bài giảng · Buổi 1'),
              v('1vjQWxuwYhwmLd_MfN_rso7DZO9mlcF9X', 370, 'Trợ giảng · Buổi 1'),
            ],
            links: [
              dlink('Slide: Chú ý khi Submit trên nền tảng chấm bài Online', '1XjTISk2VDUKUcpO9lPw-1A6Jel6pc__d'),
              dlink('Slide: Độ phức tạp của thuật toán', '1tm2l5nnIhQWQKT3ts9tyogYQYthF0hpX'),
              dlink('Slide: Hàm & Các hệ đếm phổ biến', '1rPR0Yoip7wtM2l68YvW0CLH5Z5kd7l3q'),
              dlink('Slide: Lý thuyết số (Number Theory)', '1Y31T3XiNpY_LaS_pwCFFcu7LgILPV2Zl'),
              dlink('Bài tập: BasicNumberTheory.pdf', '1rgcXcEFEdLTUsuODyuC_Yw75cbPnSSAL', 'File bài tập'),
            ],
          },
          {
            n: 'd2', num: 2, title: 'Buổi 2 · Vector, Iterator & Pair trong STL',
            tags: ['STL', 'Vector', 'Iterator'],
            desc: 'Thao tác mảng động với Vector, cách dùng Iterator, Pair và áp dụng giải chuỗi bài tập đầu khóa.',
            videos: [
              v('1QyB6xCeKHfAexsEW03NsXgbkIpNBc_vJ', 320, 'Bài giảng · Buổi 2'),
              v('1AD9gdVZ1Wl40C0zlAV7mXJY6X4t8hpmA', 341, 'Trợ giảng · Buổi 2'),
            ],
            links: [
              dlink('Slide: Vector trong STL', '1cuP5GzjWuwVE7uQJQfKgT7d7NyP_ceW0'),
              dlink('Slide: Các hệ đếm phổ biến', '1FQaKah3acy2AYUrYWB6OOeEUYGHZAJm0'),
            ],
          },
          {
            n: 'd3', num: 3, title: 'Buổi 3 · Cấu trúc Set & Map (Bảng băm / Cây đỏ đen)',
            tags: ['Set', 'Map', 'Hash Table'],
            desc: 'Phân biệt Set, Multiset, Unordered_set và Map, Unordered_map; ứng dụng đếm tần suất và tra cứu nhanh O(log N) / O(1).',
            videos: [
              v('1ZL4C_Bx-l7G_0K6qW7bGEPs9JxQKuxP_', 231, 'Bài giảng · Buổi 3'),
              v('1hKrLQVKwlafFgamiOIDqIAE9eZ8VmNHQ', 390, 'Trợ giảng · Buổi 3'),
            ],
            links: [
              dlink('Slide: Cấu trúc dữ liệu SET', '1GhGJJWskpqulsGEwZ-qFENn6834xtNXt'),
              dlink('Slide: Cấu trúc dữ liệu MAP', '1t1Fe_2n2bvUKGM9-SszslPNai7cJpYiV'),
              dlink('Bài tập: Set_Map.pdf', '1J2EpGz9BWbnLnLcU9OUZYFrnIXgrPAqe', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 02 ---------------- */
      {
        id: 'dm2', hue: 48, title: 'Kỹ thuật Mảng, Hai con trỏ, Cửa sổ trượt & Xâu ký tự',
        desc: 'Tối ưu các bài toán mảng 1D/2D từ O(N²) xuống O(N) bằng Mảng cộng dồn, Mảng hiệu, Two Pointers, Sliding Window và xử lý Xâu.',
        lessons: [
          {
            n: 'd4', num: 4, title: 'Buổi 4 · Mảng 1 chiều, Mảng cộng dồn & Mảng hiệu',
            tags: ['Prefix Sum', 'Difference Array'],
            desc: 'Kỹ thuật Prefix Sum trả lời truy vấn tổng đoạn trong O(1) và Difference Array cập nhật tăng/giảm đoạn trong O(1).',
            videos: [
              v('1B7rns_XKRG1vHt2Vt2ehZeeqI4V5TGeT', 221, 'Bài giảng · Buổi 4'),
              v('19Fcb3tOTk8ybh8kWYgBFoH_SXo_mguHY', 353, 'Trợ giảng · Buổi 4'),
            ],
            links: [
              dlink('Slide: Mảng 1 chiều', '1aeJnxDUgWYERPcjk1uUiH_uzlLGnsXhg'),
              dlink('Slide: Mảng cộng dồn & Mảng hiệu', '1jLnmt3CqT6LSQ6WB9fX7iU6QOJhqqwJK'),
            ],
          },
          {
            n: 'd5', num: 5, title: 'Buổi 5 · Mảng 2 chiều, Hai con trỏ & Cửa sổ trượt',
            tags: ['2D Array', 'Two Pointers', 'Sliding Window'],
            desc: 'Prefix Sum trên lưới 2 chiều, kỹ thuật Hai con trỏ (Two Pointers) và Cửa sổ trượt (Sliding Window) tối ưu dãy con liên tiếp.',
            videos: [
              v('1U6QOWf_Lr2WXNkN4Wiz4KMKWwT5D7kdA', 223, 'Bài giảng · Buổi 5'),
              v('1Mmgrjx7AxenN3E_ljOxbsdAzHvSOAzc4', 357, 'Trợ giảng · Buổi 5'),
            ],
            links: [
              dlink('Slide: Mảng 2 chiều', '1omzeHDjsKz5vRDDjIVD9MicjGHFYpTlD'),
              dlink('Bài tập: SlidingWindowExample.pdf', '1pOBn1BeqmPZNVZcqCbD5AnHn67UlSgxW', 'File bài tập'),
              dlink('Bài tập: TwoPointer.docx', '1kmpys_MgzM01E_DbD0-27LIrfaIP93mE', 'File bài tập'),
            ],
          },
          {
            n: 'd6', num: 6, title: 'Buổi 6 · Xử lý Xâu ký tự nâng cao (String)',
            tags: ['String', 'stringstream'],
            desc: 'Các kỹ thuật tách từ, chuẩn hoá chuỗi, xử lý số nguyên lớn dạng xâu và bài toán xâu đối xứng / tần suất ký tự.',
            videos: [
              v('1jBLBodX8Q1fJKQ1L8PIvGX98CfUih1vz', 213, 'Bài giảng · Buổi 6'),
              v('1J_JGe_xFcacfwH-qAnLniISsEXug-kiZ', 358, 'Trợ giảng · Buổi 6'),
            ],
            links: [
              dlink('Slide: Xâu ký tự (STRING)', '1GJwoCcY9pBdGQIPs3lyMqC0yO_4pw6Tr'),
              dlink('Bài tập: XauKiTu.pdf', '1j2izacE0ZJ_uaNLiQ2bNGQXyyU91QPbs', 'File bài tập'),
              dlink('Bài tập: String_C++.docx', '1BTQndl4HI5nQtcmOf7H3zIWzVniuCBwX', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 03 ---------------- */
      {
        id: 'dm3', hue: 158, title: 'Đệ quy, Sắp xếp & Tìm kiếm nhị phân',
        desc: 'Tư duy đệ quy, xây dựng comparator sắp xếp tuỳ chỉnh, Binary Search và kỹ thuật chặt nhị phân kết quả.',
        lessons: [
          {
            n: 'd7', num: 7, title: 'Buổi 7 · Tư duy Đệ quy & Các thuật toán Sắp xếp',
            tags: ['Recursion', 'Sorting', 'Comparator'],
            desc: 'Bản chất ngăn xếp lời gọi đệ quy, các thuật toán sắp xếp kinh điển (Merge Sort, Quick Sort) và viết hàm so sánh tuỳ biến.',
            videos: [
              v('1_STX-UBeuOO6qDzjomMpHpT-eyynmPoO', 202, 'Bài giảng · Buổi 7'),
              v('1fDzBlj2fXSpKL2RvCfcBA3eqlv-Nl1Z5', 362, 'Trợ giảng · Buổi 7'),
            ],
            links: [
              dlink('Slide: Đệ quy', '1cBfrBgNWLRC5DiuO5dthrNyV9hC4wwuS'),
              dlink('Slide: Thuật toán Sắp xếp', '1T7DL-0TEtofPiDctA-UirdLYKr691iaM'),
            ],
          },
          {
            n: 'd8', num: 8, title: 'Buổi 8 · Tìm kiếm nhị phân, lower_bound & upper_bound',
            tags: ['Binary Search', 'lower_bound'],
            desc: 'Tìm kiếm nhị phân trên mảng đã sắp xếp trong O(log N) và tìm vị trí đầu tiên / cuối cùng thoả mãn điều kiện.',
            videos: [
              v('1_Kuvyhby8dU6ZZTnkMAKbL7_Z0I--ha0', 185, 'Bài giảng · Buổi 8'),
              v('121EeNzuFUl7guMoOadmHY-TTOlLFCKod', 275, 'Trợ giảng · Buổi 8'),
            ],
            links: [
              dlink('Slide: Thuật toán Tìm kiếm', '1D_M4YxNxWY-Hh8uOTXlUD5k-8tuqEkiM'),
              dlink('Bài tập: SapXep_TimKiem.pdf', '1F7I1jCR5owd8xpXoUyNO5ZBiJr-SR2O8', 'File bài tập'),
            ],
          },
          {
            n: 'd9', num: 9, title: 'Buổi 9 · Chặt nhị phân kết quả (Binary Search on Answer)',
            tags: ['Binary Search on Answer', 'Optimization'],
            desc: 'Kỹ thuật cực kỳ quan trọng: biến bài toán tối ưu (tìm min của max / max của min) thành bài toán kiểm tra tính đơn điệu.',
            videos: [
              v('1063IQ56w0Wn6lqy9kOFc0pasyxUMYEKz', 206, 'Bài giảng · Buổi 9'),
              v('1VP3WKTySzD7KDQgkZYt_lw3vh4BSkr0S', 345, 'Trợ giảng · Buổi 9'),
            ],
            links: [
              dlink('Bài tập: SapXep_TimKiem.pdf', '1F7I1jCR5owd8xpXoUyNO5ZBiJr-SR2O8', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 04 ---------------- */
      {
        id: 'dm4', hue: 282, title: 'Thuật toán Sinh, Quay lui & Nhánh cận',
        desc: 'Liệt kê cấu hình tổ hợp bằng phương pháp sinh kế tiếp và duyệt cây trạng thái bằng Quay lui – Nhánh cận (Backtracking).',
        lessons: [
          {
            n: 'd10', num: 10, title: 'Buổi 10 · Thuật toán Sinh kế tiếp (Xâu nhị phân, Tổ hợp, Hoán vị)',
            tags: ['Generation', 'Permutation', 'Combination'],
            desc: 'Sinh xâu nhị phân, tập con k phần tử, hoán vị kế tiếp và phân hoạch số nguyên theo thứ tự từ điển.',
            videos: [
              v('1TLOStsQD05r5tbouYVvJRD7X3POzVZXT', 212, 'Bài giảng · Buổi 10'),
              v('1lRxCNTUmWY5liNuW_Mfo720mW75qVafO', 312, 'Trợ giảng · Buổi 10'),
            ],
            links: [
              dlink('Slide: Thuật toán Sinh', '1yQZ_ifOlDthc_GfmqwYivHp2RkaiF2mJ'),
              dlink('Bài tập: SinhKeTiep.pdf', '1bSV7CvwvEu_iSblD4iQhNe8lYR8zjBfz', 'File bài tập'),
              dlink('Bài tập: ThuatToanSinh.pdf', '1emSpAoUhFmIu3s5HPWyEo7vVG0uASdJT', 'File bài tập'),
            ],
          },
          {
            n: 'd11', num: 11, title: 'Buổi 11 · Thuật toán Quay lui (Backtracking) nền tảng',
            tags: ['Backtracking', 'N-Queens', 'Maze'],
            desc: 'Mô hình chuẩn Try(i) của thuật toán quay lui: giải bài toán N quân hậu, dãy con có tổng bằng K và tìm đường trong mê cung.',
            videos: [
              v('14IPNX_sXABz4rWBJttHWGTEfcxOF1zrm', 398, 'Bài giảng · Buổi 11'),
              v('1i-sKqrht4vYoVKarBlRbOxYA_3QLsc13', 333, 'Trợ giảng · Buổi 11'),
            ],
            links: [
              dlink('Bài tập: QuayLuiNhanhCan1.pdf', '1wjerao_jVm3mv2olId1ulELw01tYWvS1', 'File bài tập'),
              dlink('Bài tập: QuayLuiNhanhCan.docx', '1EBK7z2wstTj2DkLIpsksCXUuhiEoIESp', 'File bài tập'),
            ],
          },
          {
            n: 'd12', num: 12, title: 'Buổi 12 · Kỹ thuật Nhánh cận (Branch and Bound)',
            tags: ['Branch and Bound', 'Pruning', 'TSP'],
            desc: 'Đánh giá cận để cắt tỉa sớm các nhánh không thể dẫn tới nghiệm tối ưu (bài toán Người du lịch TSP, phân công công việc).',
            videos: [
              v('12jPaXy8jg9RTl7jcOAxJW_gAtOwQKyIT', 207, 'Bài giảng · Buổi 12'),
              v('1qi8U6qZ7t4uMLjjgpQVFwSjJapYdHcRm', 372, 'Trợ giảng · Buổi 12'),
            ],
            links: [
              dlink('Bài tập: QuayLuiNhanhCan1.docx', '11g_DtnGC17N2u9rIsi5SrNjrt-7oWDDn', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 05 ---------------- */
      {
        id: 'dm5', hue: 342, title: 'Tham lam, Chia để trị & Quy hoạch động (DP)',
        desc: 'Ba trụ cột thiết kế giải thuật quan trọng nhất trong thi đấu lập trình và phỏng vấn Big Tech.',
        lessons: [
          {
            n: 'd13', num: 13, title: 'Buổi 13 · Giải thuật Tham lam (Greedy) & Chia để trị',
            tags: ['Greedy', 'Divide and Conquer'],
            desc: 'Chiến lược chọn tối ưu cục bộ (lập lịch công việc, đổi tiền, nối dây) và chia bài toán lớn thành các bài toán con độc lập (luỹ thừa nhị phân, dãy Fibonacci ma trận).',
            videos: [
              v('1N-tjraISwg8r19nXJ68IYTbdLfVa69Tn', 196, 'Bài giảng · Buổi 13 (Phần 1)'),
              v('1mtCzT_nkxUKlYedRCJgDUv_8-PaWzM7G', 74, 'Bài giảng · Buổi 13 (Phần 2)'),
              v('1cgysjmDUMEB-9Y5SsSL8YSWJV40OfVKB', 324, 'Trợ giảng · Buổi 13'),
            ],
            links: [
              dlink('Bài tập: Greedy.pdf', '1hHv5AKp7q1LDReH4Ndj44C4n-orpQkpp', 'File bài tập'),
              dlink('Bài tập: DivideAndConquer.pdf', '1GgMBX63HNwmvFV7z9jZ1dWZoE_KlGKn5', 'File bài tập'),
            ],
          },
          {
            n: 'd14', num: 14, title: 'Buổi 14 · Nhập môn Quy hoạch động (Dynamic Programming)',
            tags: ['DP 1D', 'LIS', 'Coin Change'],
            desc: 'Bài toán con gối nhau, công thức truy hồi, ghi nhớ (Memoization) vs bảng phương án (Tabulation): bậc thang, đổi xu, dãy con tăng dài nhất (LIS).',
            videos: [
              v('1gm1i0aAG8fPUnD58YSwYYi6KoWHosvDm', 272, 'Bài giảng · Buổi 14'),
              v('1mHyPSVqaT8l1ogqUA3JtiSqBd_ue_xuz', 245, 'Trợ giảng · Buổi 14'),
            ],
            links: [
              dlink('Bài tập: QHD.pdf (Quy hoạch động)', '1GADT6BRyZ81KzQ5BzPzBVj8zx4AODc-S', 'File bài tập'),
            ],
          },
          {
            n: 'd15', num: 15, title: 'Buổi 15 · Quy hoạch động 2 chiều: Cái túi (Knapsack) & Xâu con chung (LCS)',
            tags: ['DP 2D', 'Knapsack', 'LCS'],
            desc: 'Bài toán Cái túi 0/1, Cái túi không giới hạn, Xâu con chung dài nhất (LCS), khoảng cách chỉnh sửa (Edit Distance) và đường đi trên lưới.',
            videos: [
              v('1xb_Seekl98TR9m0K5Yq8AxDF4lo_GGp1', 286, 'Bài giảng · Buổi 15'),
              v('1IxqW4vHryMcWQ95a8QY2MntENj7kHS5J', 213, 'Trợ giảng · Buổi 15'),
            ],
            links: [
              dlink('Bài tập: QHD.pdf (Quy hoạch động)', '1GADT6BRyZ81KzQ5BzPzBVj8zx4AODc-S', 'File bài tập'),
            ],
          },
          {
            n: 'd16', num: 16, title: 'Buổi 16 · Các dạng Quy hoạch động nâng cao & Tối ưu bộ nhớ',
            tags: ['DP Optimization', 'Palindrome DP'],
            desc: 'Xâu con đối xứng dài nhất, tổng tập con (Subset Sum) và kỹ thuật nén mảng 2 chiều xuống 1 chiều.',
            videos: [
              v('1kzZrlF6RM1wZ0jHNXYFJywDPXo7OkRsj', 285, 'Bài giảng · Buổi 16'),
              v('1EIsMc3JwUtMqDq-yHYHajBVXDO3AZxOH', 317, 'Trợ giảng · Buổi 16'),
            ],
            links: [
              dlink('Bài tập: QHD.pdf (Quy hoạch động)', '1GADT6BRyZ81KzQ5BzPzBVj8zx4AODc-S', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 06 ---------------- */
      {
        id: 'dm6', hue: 196, title: 'Ngăn xếp (Stack), Hàng đợi (Queue) & Priority Queue',
        desc: 'Cấu trúc LIFO, FIFO, Monotonic Stack/Deque và Heap giải quyết hàng loạt bài toán phỏng vấn kinh điển trong O(N).',
        lessons: [
          {
            n: 'd17', num: 17, title: 'Buổi 17 · Ngăn xếp (Stack) & Ngăn xếp đơn điệu (Monotonic Stack)',
            tags: ['Stack', 'Monotonic Stack', 'Histogram'],
            desc: 'Kiểm tra dấu ngoặc hợp lệ, tính giá trị biểu thức trung tố/hậu tố, phần tử lớn hơn đầu tiên bên phải (Next Greater Element) và hình chữ nhật lớn nhất.',
            videos: [
              v('1GfFAR6zBRikG3VOq4xWKwJ69guakZ-XG', 355, 'Bài giảng · Buổi 17'),
              v('1qs0kVsN2oAhaliq5pSCw6ija2N-bIeY5', 275, 'Trợ giảng · Buổi 17'),
            ],
            links: [
              dlink('Slide: Ngăn xếp - Hàng đợi - Hàng đợi ưu tiên', '1gJEmPYQ9VJFQOLSV0jednD3SQOxdw9FD'),
              dlink('Bài tập: Stack.docx', '1Lh8SvNf7tMiSQPpFUXM7lFQS4DyaxhIz', 'File bài tập'),
            ],
          },
          {
            n: 'd18', num: 18, title: 'Buổi 18 · Hàng đợi (Queue), Deque & Hàng đợi ưu tiên (Heap)',
            tags: ['Queue', 'Deque', 'Priority Queue'],
            desc: 'Ứng dụng Queue sinh số / biến đổi trạng thái ít bước nhất, Deque tìm max trên cửa sổ trượt và Priority Queue (Max/Min Heap).',
            videos: [
              v('1v2n9iFVa5Y-EE1DOeEHmWVmCeJ8AhuaR', 329, 'Bài giảng · Buổi 18'),
              v('1zVGNznatOeCM1sVyD9bSg0GD7cT_WN11', 313, 'Trợ giảng · Buổi 18 (Phần 1)'),
              v('1D1M7grgVGECBFJZ8f86Ha8W9n626Nfm7', 29, 'Trợ giảng · Buổi 18 (Phần 2)'),
            ],
            links: [
              dlink('Bài tập: Queue.pdf', '1k7tA18_bFak2SO5SHjZtyIFEqB0-_o5z', 'File bài tập'),
              dlink('Bài tập: Queue.docx', '1SL_c_le5XGGO4EFRrK2ongq8chgWFvUm', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 07 ---------------- */
      {
        id: 'dm7', hue: 222, title: 'Lý thuyết Đồ thị toàn tập (DFS, BFS, DSU, MST, Dijkstra)',
        desc: 'Biểu diễn đồ thị, duyệt chiều sâu/rộng, loang trên lưới, thành phần liên thông mạnh, Disjoint Set Union, Kruskal và Dijkstra.',
        lessons: [
          {
            n: 'd19', num: 19, title: 'Buổi 19 · Biểu diễn Đồ thị & Thuật toán duyệt DFS, BFS',
            tags: ['Graph', 'DFS', 'BFS'],
            desc: 'Ma trận kề, danh sách cạnh, danh sách kề; cài đặt DFS và BFS tìm đường đi, đếm thành phần liên thông.',
            videos: [
              v('1CGdfhybvVhyoV4rsj-FmiBLtW63aTUKb', 231, 'Bài giảng · Buổi 19'),
              v('1GoVA0C2edZGwBFDOBvmv2xZlhNKw4rgR', 353, 'Trợ giảng · Buổi 19'),
            ],
            links: [
              dlink('Slide Graph 1: Khái niệm cơ bản về Lý thuyết đồ thị', '1Gfv0-F0chu0ib3sr8BNV26-fAgvRJEwM'),
              dlink('Slide Graph 2: Biểu diễn đồ thị', '1zbcaKQoqFQKpdOB_weun4yTMCPO4Y2hK'),
              dlink('Slide Graph 3: Thuật toán DFS & BFS', '1VFyhgoiV-Qo27GK90Yj6w7qzFnPVWawc'),
              dlink('Bài tập: Graph.pdf', '17VzK5LhqvjTjOoaonoeLMrNNIXEAnQYW', 'File bài tập'),
            ],
          },
          {
            n: 'd20', num: 20, title: 'Buổi 20 · Ứng dụng DFS/BFS, Loang trên lưới 2D & Kiểm tra chu trình',
            tags: ['BFS on Grid', 'Cycle Detection', 'Topo Sort'],
            desc: 'BFS tìm đường ngắn nhất trên lưới mê cung, kiểm tra đồ thị hai phía (Bipartite), phát hiện chu trình và Sắp xếp Topo.',
            videos: [
              v('1vUzGP_JZ8q1iAq1yG8WIMhCnBImPzz1C', 222, 'Bài giảng · Buổi 20'),
              v('1Q6C1GGuvknp8SKH_fg79dOIxpJjHeRaV', 157, 'Trợ giảng · Buổi 20 (Phần 1)'),
              v('1Tk9A1ZmhMV1LtBnX06bFie4RtBubT_8q', 205, 'Trợ giảng · Buổi 20 (Phần 2)'),
            ],
            links: [
              dlink('Slide Graph 4: Ứng dụng DFS & BFS', '1Sbbw0jaAFMizjaSv58gHVxSG64PHjhwm'),
              dlink('Bài tập: BFSOnGrid.pdf', '1onUU0eV9QLvNYpVzk-a_7xIO5SiEHoB1', 'File bài tập'),
              dlink('Bài tập: DuyetDoThi.docx', '1i13WBKyokT8NgUNfZWlpV3sDNKHJzBbF', 'File bài tập'),
            ],
          },
          {
            n: 'd21', num: 21, title: 'Buổi 21 · Thành phần liên thông mạnh (Kosaraju/Tarjan), DSU & Cây khung cực tiểu',
            tags: ['SCC', 'DSU', 'Kruskal', 'Prim'],
            desc: 'Cấu trúc các tập hợp rời nhau (Disjoint Set Union – gộp theo kích thước + nén đường) và thuật toán Kruskal/Prim tìm Cây khung nhỏ nhất (MST).',
            videos: [
              v('1L11HmlPC2crdIzYPJLflDIi6KimD7Ulo', 345, 'Bài giảng · Buổi 21'),
              v('1ppeT1f8c4mnWesDDcAzPgDbE3mP1gpYH', 276, 'Trợ giảng · Buổi 21'),
            ],
            links: [
              dlink('Slide Graph 5: Thành phần liên thông mạnh', '1MKC2YCrb2eAnjubYMJbIaFKKfWOsdEnV'),
              dlink('Slide Graph 6: Cấu trúc DSU (Union-Find)', '17XGaNxl0j0f3rMnrPeLbQzV4R0pgYXhE'),
              dlink('Slide Graph 7: Cây khung cực tiểu (MST)', '1u1mZnEo-yRgtVw7iBT8Fsss0io_FZWCn'),
            ],
          },
          {
            n: 'd22', num: 22, title: 'Buổi 22 · Thuật toán Đường đi ngắn nhất (Dijkstra, Bellman-Ford, Floyd)',
            tags: ['Dijkstra', 'Bellman-Ford', 'Floyd-Warshall'],
            desc: 'Tìm đường đi ngắn nhất trên đồ thị có trọng số không âm bằng Dijkstra + Priority Queue O((V + E) log V) và đồ thị có cạnh âm.',
            videos: [
              v('15Su2Xx1VV1Edw6yHta0FJjzynBhB3L2Q', 305, 'Bài giảng · Buổi 22'),
              v('1sb1BDXe3SSDV-H0DawBgwKYS1R1WVETd', 267, 'Trợ giảng · Buổi 22'),
            ],
            links: [
              dlink('Slide Graph 8: Thuật toán tìm đường đi ngắn nhất', '1Dhv6_LBumoZK-VOI38eUy67BVa7gPCFw'),
              dlink('Bài tập: DoThiNangCao.pdf', '1It6ef2tQxQmFoEJot-cNhC0VvogCmKrM', 'File bài tập'),
            ],
          },
        ],
      },

      /* ---------------- CHẶNG 08 ---------------- */
      {
        id: 'dm8', hue: 135, title: 'Cây nhị phân, Cây Fenwick (BIT) & Segment Tree',
        desc: 'Cấu trúc cây phân cấp, Cây tìm kiếm nhị phân (BST) và hai cấu trúc truy vấn đoạn nâng cao: Fenwick Tree & Segment Tree.',
        lessons: [
          {
            n: 'd23', num: 23, title: 'Buổi 23 · Cây nhị phân & Cây tìm kiếm nhị phân (BST)',
            tags: ['Binary Tree', 'BST', 'Traversal'],
            desc: 'Duyệt cây theo thứ tự trước (Preorder), giữa (Inorder), sau (Postorder), duyệt theo mức (Level-order) và các thao tác trên BST.',
            videos: [
              v('1cOKZ2yuk9L2aVuj-PvymnfiP_rvRGomZ', 324, 'Bài giảng · Buổi 23'),
              v('1z-QEu047jZZWaJWSClEwVHFCaxInn5MN', 273, 'Trợ giảng · Buổi 23'),
            ],
            links: [
              dlink('Slide: Cây nhị phân (Binary Tree & BST)', '1Ih8zANK5biIb_KwLjaJLBr_-zI7Ovp3T'),
              dlink('Bài tập: BinaryTree.docx', '10xNGNnezPOwr4sSvzrhbcJ_k1-vpr6rc', 'File bài tập'),
            ],
          },
          {
            n: 'd24', num: 24, title: 'Buổi 24 · Tổng ôn & Chữa bài tập Cây nhị phân / Đồ thị nâng cao',
            tags: ['Review', 'Practice', 'Contest'],
            desc: 'Buổi trợ giảng tổng hợp cuối lộ trình chính: phân tích bẫy thường gặp và chữa các bài toán Cây & Đồ thị vận dụng cao.',
            videos: [
              v('1y1Nan6CO1EC5zm9T0lPXIk9L_5TwckBu', 305, 'Trợ giảng · Buổi 24'),
            ],
            links: [
              dlink('Bảng theo dõi Nội dung các buổi Trợ giảng (.xlsx)', '1HEDqJntwiQDh95dbOS17fv5Xu5ojgvD9', 'Excel lộ trình'),
            ],
          },
          {
            n: 'd25', num: 25, title: 'Chuyên đề bổ sung · Cây Fenwick (Binary Indexed Tree - BIT)',
            tags: ['Fenwick Tree', 'BIT', 'Range Query'],
            desc: 'Cấu trúc cực kỳ ngắn gọn sử dụng phép toán bit (i & -i) để vừa cập nhật phần tử vừa truy vấn tổng tiền tố / đoạn trong O(log N).',
            videos: [
              v('1OfN6aXakZ-t3umiQdjumdUNggLeO1MT_', 40, 'Chuyên đề · Cây Fenwick'),
            ],
            links: [
              dlink('Sách tham khảo: Competitive Programmer\'s Handbook (CPH.pdf)', '17TBfE_BR8TDRLvdGmwkw6N40KgmXhBrQ', 'Sách PDF'),
            ],
          },
          {
            n: 'd26', num: 26, title: 'Chuyên đề bổ sung · Cây phân đoạn (Segment Tree – 3 phần)',
            tags: ['Segment Tree', 'Range Min/Max/Sum'],
            desc: 'Xây dựng cây phân đoạn quản lý các đoạn con [L, R] để xử lý bài toán truy vấn min/max/sum và cập nhật trên đoạn trong O(log N).',
            videos: [
              v('1pJ1oC7VG1VrN0BokNeJAGA3HigQV1E-E', 48, 'Segment Tree · Phần 1'),
              v('1ni0ZxdDQjce8ttLzt68cpds2fHwLQr4Y', 28, 'Segment Tree · Phần 2'),
              v('18yV2-e6boe3nAa8afaehKkTfhEfXhnfk', 25, 'Segment Tree · Phần 3'),
            ],
            links: [
              dlink('Sách tham khảo thuật toán: e-maxx.pdf (CP-Algorithms)', '1Dqgg_Gu3tahI5SzjiyofP0xHNr4UXJYW', 'Sách PDF'),
            ],
          },
        ],
      },
    ],

    resources: [
      { url: 'https://drive.google.com/drive/folders/1j3-QWV82b05a4QGJaiNGKKawuT0tHuOQ', name: 'Thư mục Drive · 28 video', title: 'Thư mục BÀI GIẢNG gốc', module: 'dm1' },
      { url: 'https://drive.google.com/drive/folders/1KiP3jl21hyzLBsrSu-Dwo116MLNqjtaH', name: 'Thư mục Drive · 26 video + Excel', title: 'Thư mục TRỢ GIẢNG chữa bài', module: 'dm1' },
      { url: 'https://drive.google.com/drive/folders/1rAj3E970LmuOM6xzEawmoWGa_Mi9-Go5', name: 'Thư mục Drive · 27 PDF', title: 'Thư mục SLIDE bài giảng (3_slide & CTDL)', module: 'dm3' },
      { url: 'https://drive.google.com/drive/folders/1OPuqZ4WHK-ELaysrcE7NdBTk0GByL_iI', name: 'Thư mục Drive · 29 file', title: 'Thư mục FILE BÀI TẬP (PDF & Word)', module: 'dm4' },
      { id: '1HEDqJntwiQDh95dbOS17fv5Xu5ojgvD9', name: 'NỘI DUNG BUỔI TRỢ GIẢNG VINH.xlsx', title: 'Bảng nội dung chi tiết các buổi Trợ giảng', module: 'dm8' },
      { id: '17TBfE_BR8TDRLvdGmwkw6N40KgmXhBrQ', name: 'CPH.pdf · Antti Laaksonen', title: 'Sách Competitive Programmer\'s Handbook', module: 'dm8', also: ['dm5', 'dm7'] },
      { id: '1Dqgg_Gu3tahI5SzjiyofP0xHNr4UXJYW', name: 'e-maxx.pdf · CP-Algorithms', title: 'Tuyển tập thuật toán E-Maxx / CP-Algorithms', module: 'dm8', also: ['dm7'] },
      { url: 'https://cses.fi/problemset/', name: 'cses.fi/problemset', title: 'CSES Problem Set · 300 bài chuẩn luyện DSA', module: 'dm5', also: ['dm7', 'dm8'] },
    ],
  };

  /* =========================================================
     TRẮC NGHIỆM & 16 BÀI TẬP CÀI ĐẶT THUẬT TOÁN (CHẤM TỰ ĐỘNG)
     Viết hàm bằng JavaScript để chạy kiểm thử trực tiếp trên trình duyệt
     (cùng bản chất tư duy thuật toán với C++: độ phức tạp, biên, trường hợp đặc biệt).
     ========================================================= */
  window.DSA_EXERCISES = {
    /* ---------------- 01 · Độ phức tạp, Lý thuyết số & Set/Map ---------------- */
    dm1: {
      quiz: [
        { q: 'Với giới hạn thời gian 1 giây trên các hệ thống chấm Online Judge (khoảng 10⁸ phép toán), nếu N = 10⁵ thì thuật toán cần có độ phức tạp tối đa khoảng bao nhiêu để không bị TLE?',
          options: ['O(N²)', 'O(N log N) hoặc O(N)', 'O(2ᴺ)', 'O(N³)'],
          answer: 1, explain: 'Với N = 10⁵, O(N²) = 10¹⁰ phép toán sẽ vượt quá 1 giây (TLE); cần tối ưu xuống O(N log N) ≈ 1.7×10⁶ hoặc O(N).' },
        { q: 'Độ phức tạp thời gian của thuật toán Sàng số nguyên tố Eratosthenes từ 1 đến N là bao nhiêu?',
          options: ['O(N√N)', 'O(N log log N)', 'O(N²)', 'O(log N)'],
          answer: 1, explain: 'Nhờ chỉ đánh dấu bội từ p*p cho các số nguyên tố p ≤ √N, tổng số bước xấp xỉ N·(1/2 + 1/3 + 1/5 + ...) = O(N log log N).' },
        { q: 'Trong C++ STL, khác biệt chính giữa std::map và std::unordered_map là gì?',
          options: ['std::map cài đặt bằng Cây đỏ-đen (khóa tự sắp xếp, thao tác O(log N)), còn unordered_map dùng Bảng băm (không thứ tự, trung bình O(1))', 'std::map nhanh hơn trong mọi trường hợp', 'unordered_map luôn tự sắp xếp khóa tăng dần', 'Không khác nhau'],
          answer: 0, explain: 'Lưu ý: trên Codeforces, unordered_map có thể bị test hiểm gây đụng độ băm O(N), khi đó dùng std::map O(log N) hoặc custom hash.' },
        { q: 'Để kiểm tra một số nguyên dương N (tới 10¹²) có phải là số nguyên tố hay không, vòng lặp kiểm tra ước chỉ cần chạy tới đâu?',
          options: ['Chạy từ 2 đến N - 1', 'Chạy từ 2 đến √N (i * i <= N)', 'Chạy từ 2 đến N / 2', 'Chạy từ 2 đến log₂(N)'],
          answer: 1, explain: 'Nếu N là hợp số thì luôn có ít nhất một ước nguyên tố không vượt quá √N, giúp giảm độ phức tạp xuống O(√N).' },
        { q: 'Khi nhân hai số nguyên a, b có giá trị tới 10⁹ trong C++, lỗi phổ biến nhất khiến kết quả bị sai (WA) là gì?',
          options: ['Quên ép kiểu sang long long trước khi nhân (tràn số kiểu int 32-bit)', 'Dùng vòng lặp for', 'Dùng thư viện vector', 'Khai báo mảng toàn cục'],
          answer: 0, explain: 'Kiểu int 32-bit chỉ lưu tới ~2.14×10⁹; tích 10⁹ × 10⁹ = 10¹⁸ bắt buộc viết 1LL * a * b (kiểu long long 64-bit).' },
      ],
      tasks: [
        {
          id: 'dsa-prime-sieve', file: 'sieve.js', title: 'Sàng số nguyên tố Eratosthenes', level: 'Dễ', lessons: ['d1'],
          brief: 'Viết hàm countPrimes(n) đếm xem có bao nhiêu số nguyên tố nhỏ hơn hoặc bằng n (0 <= n <= 200000) bằng thuật toán Sàng Eratosthenes.',
          steps: [
            'Nếu n < 2 trả về 0.',
            'Khởi tạo mảng đánh dấu isPrime kích thước n + 1 (dùng Uint8Array cho nhanh và tiết kiệm bộ nhớ).',
            'Với p từ 2 đến p * p <= n: nếu p nguyên tố thì gạch các bội từ p * p bước nhảy p.',
            'Đếm và trả về số lượng số nguyên tố từ 2 đến n.',
          ],
          hint: 'Bắt đầu vòng lặp trong từ let j = p * p; j <= n; j += p.',
          starter: 'function countPrimes(n) {\n  // Cài đặt sàng Eratosthenes O(n log log n)\n}\n',
          tests: [
            ['countPrimes(1)', 0],
            ['countPrimes(10)', 4],
            ['countPrimes(100)', 25],
            ['countPrimes(10000)', 1229],
          ],
          solution: `function countPrimes(n) {
  if (n < 2) return 0;
  const composite = new Uint8Array(n + 1);
  for (let p = 2; p * p <= n; p++) {
    if (!composite[p]) {
      for (let j = p * p; j <= n; j += p) composite[j] = 1;
    }
  }
  let count = 0;
  for (let i = 2; i <= n; i++) if (!composite[i]) count++;
  return count;
}`,
        },
        {
          id: 'dsa-two-sum-map', file: 'pair_sum.js', title: 'Đếm cặp số có tổng bằng K trong O(N) với Map', level: 'Vừa', lessons: ['d2', 'd3'],
          brief: 'Cho mảng số nguyên arr và số nguyên k, viết hàm countPairsWithSum(arr, k) đếm số cặp chỉ số (i, j) với i < j sao cho arr[i] + arr[j] === k trong độ phức tạp O(N).',
          steps: [
            'Dùng một Map lưu tần suất các phần tử đã gặp bên trái.',
            'Khi xét phần tử x: phần bù cần tìm là target = k - x; cộng freq.get(target) || 0 vào kết quả.',
            'Cập nhật tăng tần suất của x trong Map lên 1.',
          ],
          hint: 'Cộng số lần xuất hiện của (k - x) TRƯỚC khi tăng tần suất của x để đảm bảo i < j.',
          starter: 'function countPairsWithSum(arr, k) {\n  \n}\n',
          tests: [
            ['countPairsWithSum([1, 5, 7, -1, 5], 6)', 3],
            ['countPairsWithSum([2, 2, 2, 2], 4)', 6],
            ['countPairsWithSum([1, 2, 3], 10)', 0],
            ['countPairsWithSum([], 0)', 0],
          ],
          solution: `function countPairsWithSum(arr, k) {
  const freq = new Map();
  let ans = 0;
  for (const x of arr) {
    ans += freq.get(k - x) || 0;
    freq.set(x, (freq.get(x) || 0) + 1);
  }
  return ans;
}`,
        },
      ],
    },

    /* ---------------- 02 · Prefix Sum, Hai con trỏ & Xâu ---------------- */
    dm2: {
      quiz: [
        { q: 'Cho mảng A chỉ số 0..N-1 và mảng cộng dồn P kích thước N+1 với P[0] = 0, P[i] = P[i-1] + A[i-1]. Tổng các phần tử đoạn [L, R] (0 <= L <= R < N) được tính trong O(1) bằng công thức nào?',
          options: ['P[R] - P[L]', 'P[R + 1] - P[L]', 'P[R] - P[L - 1]', 'P[R + 1] + P[L]'],
          answer: 1, explain: 'Dùng mảng cộng dồn độ dài N+1 có P[0] = 0 giúp công thức P[R + 1] - P[L] luôn đúng cho cả L = 0 mà không cần rẽ nhánh if.' },
        { q: 'Mảng hiệu (Difference Array) D được ứng dụng mạnh nhất cho bài toán nào dưới đây?',
          options: ['Thực hiện Q thao tác cộng thêm giá trị X vào mọi phần tử trong đoạn [L, R], sau đó in ra mảng cuối cùng', 'Sắp xếp mảng tăng dần', 'Tìm phần tử lớn nhất trên đoạn bất kỳ', 'Đảo ngược mảng'],
          answer: 0, explain: 'Mỗi thao tác tăng đoạn [L, R] lên X chỉ cần D[L] += X và D[R + 1] -= X trong O(1), cuối cùng cộng dồn lại một lần trong O(N).' },
        { q: 'Điều kiện tiên quyết để áp dụng kỹ thuật Cửa sổ trượt (Sliding Window) tìm dãy con ngắn nhất có tổng >= S bằng cách thu hẹp con trỏ trái là gì?',
          options: ['Mảng đã được sắp xếp giảm dần', 'Các phần tử trong mảng đều là số không âm (để tổng cửa sổ có tính đơn điệu khi mở rộng/thu hẹp)', 'Mảng chỉ chứa số 0 và 1', 'Độ dài mảng là luỹ thừa của 2'],
          answer: 1, explain: 'Nếu mảng có số âm, việc mở rộng cửa sổ có thể làm giảm tổng nên hai con trỏ đơn thuần không còn giữ tính đơn điệu.' },
        { q: 'Với hai xâu s1 và s2, làm thế nào kiểm tra chúng có phải là hoán vị ký tự (Anagram) của nhau trong O(N)?',
          options: ['Đếm tần suất từng ký tự của hai xâu và so sánh bảng tần suất', 'Dùng 2 vòng lặp lồng nhau O(N²)', 'Chỉ cần kiểm tra s1.length === s2.length', 'Chỉ so sánh ký tự đầu và cuối'],
          answer: 0, explain: 'Đếm tần suất xuất hiện của từng ký tự mất O(N) thời gian và O(1) bộ nhớ với bảng chữ cái cố định.' },
        { q: 'Trên mảng cộng dồn 2 chiều P (1-indexed), tổng hình chữ nhật con từ ô (r1, c1) đến (r2, c2) tính theo nguyên lý bù trừ như thế nào?',
          options: ['P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]', 'P[r2][c2] - P[r1][c1]', 'P[r2][c2] + P[r1-1][c2] + P[r2][c1-1]', 'P[r2][c2] - P[r1-1][c1-1]'],
          answer: 0, explain: 'Sau khi trừ phần phía trên và phần bên trái, góc trên-trái P[r1-1][c1-1] bị trừ 2 lần nên phải cộng bù lại 1 lần.' },
      ],
      tasks: [
        {
          id: 'dsa-prefix-sum', file: 'prefix_sum.js', title: 'Truy vấn tổng đoạn O(1) với Mảng cộng dồn', level: 'Dễ', lessons: ['d4'],
          brief: 'Viết hàm rangeSums(arr, queries) nhận mảng số nguyên arr (0-indexed) và danh sách truy vấn dạng [L, R]. Trả về mảng kết quả tổng của từng đoạn [L, R].',
          steps: [
            'Xây dựng mảng cộng dồn pref độ dài arr.length + 1 với pref[0] = 0.',
            'Với mỗi truy vấn [L, R], tổng đoạn bằng pref[R + 1] - pref[L].',
          ],
          hint: 'for (let i = 0; i < arr.length; i++) pref[i + 1] = pref[i] + arr[i];',
          starter: 'function rangeSums(arr, queries) {\n  \n}\n',
          tests: [
            ['rangeSums([2, 4, 1, 7, 3], [[0, 2], [1, 4], [3, 3]])', [7, 15, 7]],
            ['rangeSums([-5, 10, -2], [[0, 2], [0, 0]])', [3, -5]],
          ],
          solution: `function rangeSums(arr, queries) {
  const pref = new Array(arr.length + 1);
  pref[0] = 0;
  for (let i = 0; i < arr.length; i++) pref[i + 1] = pref[i] + arr[i];
  return queries.map(([l, r]) => pref[r + 1] - pref[l]);
}`,
        },
        {
          id: 'dsa-sliding-window', file: 'sliding_window.js', title: 'Dãy con liên tiếp ngắn nhất có tổng ≥ Target', level: 'Vừa', lessons: ['d5', 'd6'],
          brief: 'Cho mảng số nguyên dương nums và số dương target, viết hàm minSubArrayLen(target, nums) trả về độ dài dãy con liên tiếp ngắn nhất có tổng >= target. Nếu không tồn tại, trả về 0.',
          steps: [
            'Duy trì cửa sổ [left..right] và biến sum = tổng hiện tại.',
            'Mở rộng right, cộng nums[right] vào sum.',
            'Chừng nào sum >= target: cập nhật minLen = Math.min(minLen, right - left + 1), rồi trừ nums[left] và tăng left++.',
          ],
          hint: 'Khởi tạo ans = Infinity; cuối hàm trả về ans === Infinity ? 0 : ans.',
          starter: 'function minSubArrayLen(target, nums) {\n  \n}\n',
          tests: [
            ['minSubArrayLen(7, [2, 3, 1, 2, 4, 3])', 2],
            ['minSubArrayLen(4, [1, 4, 4])', 1],
            ['minSubArrayLen(11, [1, 1, 1, 1, 1])', 0],
            ['minSubArrayLen(15, [5, 1, 3, 5, 10, 7, 4, 9, 2, 8])', 2],
          ],
          solution: `function minSubArrayLen(target, nums) {
  let left = 0, sum = 0, ans = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      ans = Math.min(ans, right - left + 1);
      sum -= nums[left++];
    }
  }
  return ans === Infinity ? 0 : ans;
}`,
        },
      ],
    },

    /* ---------------- 03 · Đệ quy, Sắp xếp & Binary Search ---------------- */
    dm3: {
      quiz: [
        { q: 'Thuật toán Merge Sort có độ phức tạp thời gian trong trường hợp xấu nhất (Worst Case) là bao nhiêu?',
          options: ['O(N²)', 'O(N log N)', 'O(N)', 'O(log N)'],
          answer: 1, explain: 'Merge Sort luôn chia đôi mảng thành log₂(N) tầng và trộn mỗi tầng trong O(N), đảm bảo O(N log N) trong mọi trường hợp và có tính ổn định (stable).' },
        { q: 'Hàm std::lower_bound(a, a + n, x) trên mảng tăng dần trả về vị trí nào?',
          options: ['Phần tử đầu tiên LỚN HƠN HẲN x (> x)', 'Phần tử đầu tiên LỚN HƠN HOẶC BẰNG x (>= x)', 'Phần tử cuối cùng bằng x', 'Phần tử nhỏ nhất của mảng'],
          answer: 1, explain: 'lower_bound tìm vị trí đầu tiên >= x; còn upper_bound tìm vị trí đầu tiên > x. Số lần xuất hiện của x chính bằng upper_bound - lower_bound!' },
        { q: 'Trong C++ / JavaScript, nếu gọi sort() mặc định của JavaScript [10, 2, 1].sort() mà KHÔNG truyền comparator (a, b) => a - b thì điều gì xảy ra?',
          options: ['Sắp xếp đúng thành [1, 2, 10]', 'Sắp xếp theo thứ tự chuỗi từ điển thành [1, 10, 2]', 'Báo lỗi cú pháp', 'Mảng giữ nguyên'],
          answer: 1, explain: 'Array.prototype.sort() mặc định ép phần tử sang chuỗi UTF-16 để so sánh; luôn phải truyền (a, b) => a - b khi sắp xếp số!' },
        { q: 'Khi nào một bài toán tối ưu có thể giải bằng kỹ thuật "Chặt nhị phân kết quả" (Binary Search on Answer)?',
          options: ['Khi hàm kiểm tra check(X) có tính đơn điệu (ví dụ: nếu đáp án X thoả mãn thì mọi X\' > X cũng thoả mãn)', 'Khi mảng đầu vào đã được sắp xếp sẵn', 'Chỉ khi N <= 20', 'Khi bài toán không có điều kiện ràng buộc'],
          answer: 0, explain: 'Khi kết quả check(X) có dạng False, False, ..., True, True, ta có thể chặt nhị phân trên miền giá trị đáp án để tìm điểm chuyển giao nhỏ nhất.' },
        { q: 'Nếu một hàm đệ quy không có điều kiện dừng (base case) hoặc điều kiện dừng không bao giờ đạt tới, chương trình sẽ gặp lỗi gì?',
          options: ['Stack Overflow (Tràn bộ nhớ ngăn xếp lời gọi hàm)', 'Syntax Error', 'Tự động trả về 0', 'Chia cho 0'],
          answer: 0, explain: 'Mỗi lời gọi đệ quy chiếm một frame trên Call Stack; đệ quy vô hạn sẽ làm tràn Call Stack.' },
      ],
      tasks: [
        {
          id: 'dsa-lower-bound', file: 'lower_bound.js', title: 'Cài đặt lowerBound trong O(log N)', level: 'Dễ', lessons: ['d7', 'd8'],
          brief: 'Cho mảng tăng dần arr và giá trị x, viết hàm lowerBound(arr, x) trả về chỉ số đầu tiên i sao cho arr[i] >= x. Nếu mọi phần tử đều nhỏ hơn x, trả về arr.length.',
          steps: [
            'Đặt lo = 0, hi = arr.length (nửa khoảng [lo, hi)).',
            'Trong khi lo < hi: tính mid = (lo + hi) >> 1.',
            'Nếu arr[mid] >= x thì hi = mid; ngược lại lo = mid + 1.',
            'Trả về lo.',
          ],
          hint: 'Dùng mid = Math.floor((lo + hi) / 2) tránh tràn số khi mảng lớn.',
          starter: 'function lowerBound(arr, x) {\n  \n}\n',
          tests: [
            ['lowerBound([1, 3, 3, 3, 5, 8], 3)', 1],
            ['lowerBound([1, 3, 3, 3, 5, 8], 4)', 4],
            ['lowerBound([1, 3, 5], 10)', 3],
            ['lowerBound([2, 4, 6], 1)', 0],
          ],
          solution: `function lowerBound(arr, x) {
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] >= x) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
        },
        {
          id: 'dsa-binary-answer', file: 'split_array.js', title: 'Chặt nhị phân kết quả: Chia mảng thành K đoạn', level: 'Khó', lessons: ['d9'],
          brief: 'Cho mảng số nguyên dương nums và số nguyên k (1 <= k <= nums.length). Hãy chia mảng thành tối đa k đoạn con liên tiếp sao cho tổng lớn nhất trong các đoạn là NHỎ NHẤT có thể, trả về tổng nhỏ nhất đó.',
          steps: [
            'Miền đáp án: lo = max(nums) (mỗi đoạn ít nhất chứa được phần tử lớn nhất), hi = sum(nums).',
            'Viết hàm canSplit(limit): duyệt tham lam gom các phần tử liên tiếp chừng nào tổng đoạn <= limit, vượt thì mở đoạn mới; kiểm tra tổng số đoạn <= k.',
            'Chặt nhị phân tìm limit nhỏ nhất mà canSplit(limit) trả về true.',
          ],
          hint: 'Nếu canSplit(mid) đúng thì thử giảm đáp án: hi = mid; ngược lại lo = mid + 1.',
          starter: 'function splitArrayMinMax(nums, k) {\n  \n}\n',
          tests: [
            ['splitArrayMinMax([7, 2, 5, 10, 8], 2)', 18],
            ['splitArrayMinMax([1, 2, 3, 4, 5], 2)', 9],
            ['splitArrayMinMax([1, 4, 4], 3)', 4],
          ],
          solution: `function splitArrayMinMax(nums, k) {
  let lo = Math.max(...nums);
  let hi = nums.reduce((a, b) => a + b, 0);

  const canSplit = limit => {
    let parts = 1, cur = 0;
    for (const x of nums) {
      if (cur + x > limit) { parts++; cur = x; }
      else cur += x;
    }
    return parts <= k;
  };

  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (canSplit(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
        },
      ],
    },

    /* ---------------- 04 · Sinh, Quay lui & Nhánh cận ---------------- */
    dm4: {
      quiz: [
        { q: 'Số lượng xâu nhị phân độ dài N là bao nhiêu?',
          options: ['N²', '2ᴺ', 'N!', '2·N'],
          answer: 1, explain: 'Mỗi vị trí có 2 lựa chọn (0 hoặc 1), nên có tất cả 2ᴺ cấu hình.' },
        { q: 'Trong thuật toán sinh hoán vị kế tiếp (tương tự std::next_permutation), bước đầu tiên khi tìm cấu hình liền sau của mảng A là gì?',
          options: ['Tìm từ cuối về đầu vị trí i đầu tiên sao cho A[i] < A[i + 1]', 'Đảo ngược toàn bộ mảng ngay lập tức', 'Đổi chỗ phần tử đầu và cuối', 'Sắp xếp mảng giảm dần'],
          answer: 0, explain: 'Tìm điểm gãy i cuối cùng mà A[i] < A[i+1], đổi chỗ A[i] với phần tử nhỏ nhất > A[i] ở đoạn cuối, rồi lật ngược đoạn từ i+1 đến hết.' },
        { q: 'Điểm cốt lõi tạo nên chữ "Quay lui" (Backtracking) sau khi gọi đệ quy Try(i + 1) là thao tác gì?',
          options: ['Hoàn trả lại trạng thái đánh dấu cũ (unmark / pop) trước khi thử nhánh lựa chọn tiếp theo', 'Xoá toàn bộ mảng kết quả', 'Thoát chương trình bằng exit(0)', 'Tăng kích thước mảng gấp đôi'],
          answer: 0, explain: 'Ví dụ: visited[j] = true; Try(i + 1); visited[j] = false; để nhánh kế tiếp dùng lại trạng thái sạch.' },
        { q: 'Trong bài toán N Quân Hậu trên bàn cờ N×N, hai ô (r1, c1) và (r2, c2) nằm trên cùng đường chéo chính hoặc đường chéo phụ khi nào?',
          options: ['r1 - c1 === r2 - c2 hoặc r1 + c1 === r2 + c2', 'r1 * c1 === r2 * c2', 'r1 === c2', 'r1 + r2 === c1 + c2'],
          answer: 0, explain: 'Trên cùng đường chéo chính thì hiệu (hàng - cột) không đổi; trên cùng đường chéo phụ thì tổng (hàng + cột) không đổi.' },
        { q: 'Kỹ thuật Nhánh cận (Branch and Bound) cải tiến Quay lui thuần tuý bằng cách nào?',
          options: ['Tính một cận đánh giá tại trạng thái hiện tại; nếu cận đó chắc chắn không tốt hơn nghiệm tốt nhất đang có thì cắt bỏ cả nhánh cây con', 'Chạy song song trên GPU', 'Không dùng đệ quy', 'Thay mọi mảng bằng chuỗi'],
          answer: 0, explain: 'Ví dụ trong bài toán TSP với c_min là cạnh nhỏ nhất: nếu chi_phí_hiện_tại + (N - bước + 1) * c_min >= best thì dừng nhánh ngay.' },
      ],
      tasks: [
        {
          id: 'dsa-gen-binary', file: 'gen_binary.js', title: 'Sinh xâu nhị phân độ dài N có đúng K bit 1', level: 'Dễ', lessons: ['d10'],
          brief: 'Viết hàm generateBinary(n, k) trả về mảng tất cả các xâu nhị phân độ dài n có đúng k ký tự "1", sắp xếp theo thứ tự từ điển tăng dần.',
          steps: [
            'Dùng đệ quy quay lui theo từng vị trí idx từ 0 đến n - 1, lưu số bit 1 đã đặt là ones.',
            'Cắt nhánh sớm: nếu ones > k hoặc ones + (n - idx) < k thì return ngay!',
            'Thử ghép "0" trước rồi mới thử ghép "1" để kết quả tự động theo thứ tự từ điển.',
          ],
          hint: 'Cắt nhánh ones + (n - idx) < k giúp không duyệt các nhánh không còn đủ chỗ điền bit 1.',
          starter: 'function generateBinary(n, k) {\n  \n}\n',
          tests: [
            ['generateBinary(3, 2)', ['011', '101', '110']],
            ['generateBinary(4, 1)', ['0001', '0010', '0100', '1000']],
            ['generateBinary(2, 0)', ['00']],
          ],
          solution: `function generateBinary(n, k) {
  const res = [];
  function backtrack(idx, ones, cur) {
    if (ones > k || ones + (n - idx) < k) return;
    if (idx === n) { res.push(cur); return; }
    backtrack(idx + 1, ones, cur + '0');
    backtrack(idx + 1, ones + 1, cur + '1');
  }
  backtrack(0, 0, '');
  return res;
}`,
        },
        {
          id: 'dsa-n-queens', file: 'n_queens.js', title: 'Bài toán N Quân Hậu (Quay lui)', level: 'Vừa', lessons: ['d11', 'd12'],
          brief: 'Viết hàm totalNQueens(n) đếm số cách đặt n quân hậu lên bàn cờ n × n (1 <= n <= 10) sao cho không có 2 quân hậu nào ăn nhau.',
          steps: [
            'Đặt từng quân hậu ở hàng r từ 0 đến n - 1.',
            'Dùng 3 mảng đánh dấu: col[c], diag1[r - c + n], diag2[r + c].',
            'Đánh dấu trước khi gọi đệ quy hàng r + 1 và bỏ đánh dấu ngay sau khi quay lui.',
          ],
          hint: 'Với n = 8 bàn cờ vua chuẩn, đáp án kinh điển là 92 cách.',
          starter: 'function totalNQueens(n) {\n  \n}\n',
          tests: [
            ['totalNQueens(1)', 1],
            ['totalNQueens(4)', 2],
            ['totalNQueens(8)', 92],
          ],
          solution: `function totalNQueens(n) {
  const col = new Uint8Array(n);
  const d1 = new Uint8Array(2 * n);
  const d2 = new Uint8Array(2 * n);
  let count = 0;

  function dfs(r) {
    if (r === n) { count++; return; }
    for (let c = 0; c < n; c++) {
      if (col[c] || d1[r - c + n] || d2[r + c]) continue;
      col[c] = d1[r - c + n] = d2[r + c] = 1;
      dfs(r + 1);
      col[c] = d1[r - c + n] = d2[r + c] = 0;
    }
  }
  dfs(0);
  return count;
}`,
        },
      ],
    },

    /* ---------------- 05 · Tham lam, Chia để trị & Quy hoạch động ---------------- */
    dm5: {
      quiz: [
        { q: 'Trong bài toán Lập lịch hoạt động (Activity Selection: chọn nhiều đoạn [start, end] không giao nhau nhất), chiến lược Tham lam nào luôn cho kết quả tối ưu?',
          options: ['Chọn hoạt động bắt đầu sớm nhất', 'Sắp xếp tăng dần theo thời điểm KẾT THÚC (end) và ưu tiên chọn hoạt động kết thúc sớm nhất có start >= thời điểm kết thúc trước đó', 'Chọn hoạt động có độ dài ngắn nhất', 'Chọn hoạt động có độ dài dài nhất'],
          answer: 1, explain: 'Kết thúc càng sớm thì càng nhường lại nhiều không gian thời gian nhất cho các hoạt động phía sau.' },
        { q: 'Thuật toán Luỹ thừa nhị phân (Binary Exponentiation) tính aⁿ mod M có độ phức tạp bao nhiêu?',
          options: ['O(n)', 'O(log n)', 'O(√n)', 'O(1)'],
          answer: 1, explain: 'Chia đôi số mũ ở mỗi bước: nếu n chẵn thì aⁿ = (a^(n/2))², giúp tính a^(10¹⁸) mod M chỉ trong ~60 phép nhân!' },
        { q: 'Hai tính chất cốt lõi để một bài toán giải được bằng Quy hoạch động (Dynamic Programming) là gì?',
          options: ['Cấu trúc con tối ưu (Optimal Substructure) và Các bài toán con gối nhau (Overlapping Subproblems)', 'Mảng đầu vào phải được sắp xếp sẵn và không có số âm', 'Đồ thị không có chu trình và liên thông', 'Luôn dùng ít bộ nhớ hơn Tham lam'],
          answer: 0, explain: 'Nhờ các bài toán con lặp đi lặp lại, việc lưu kết quả vào bảng DP giúp tránh tính lại hàng tỷ lần như đệ quy ngây thơ.' },
        { q: 'Trong bài toán Cái túi 0/1 (mỗi đồ vật chỉ được chọn tối đa 1 lần), khi tối ưu mảng DP xuống 1 chiều dp[0..W], vòng lặp trọng lượng j phải duyệt theo chiều nào?',
          options: ['Duyệt NGƯỢC từ W giảm về weight[i]', 'Duyệt XUÔI từ weight[i] tăng lên W', 'Chiều nào cũng cho kết quả giống nhau', 'Chỉ duyệt các chỉ số chẵn'],
          answer: 0, explain: 'Duyệt ngược từ W về weight[i] đảm bảo dp[j - weight[i]] là trạng thái của bước i-1 (mỗi vật chỉ dùng 1 lần). Nếu duyệt xuôi sẽ thành Cái túi vô hạn (Unbounded Knapsack)!' },
        { q: 'Độ phức tạp tối ưu nhất để tìm độ dài Dãy con tăng dài nhất (LIS) của mảng N phần tử bằng kết hợp DP + Binary Search (lower_bound) là bao nhiêu?',
          options: ['O(N²)', 'O(N log N)', 'O(2ᴺ)', 'O(N)'],
          answer: 1, explain: 'Duy trì mảng tails[k] là phần tử kết thúc nhỏ nhất của dãy con tăng độ dài k+1 và dùng lower_bound cập nhật trong O(log N) mỗi bước.' },
      ],
      tasks: [
        {
          id: 'dsa-activity-greedy', file: 'greedy_schedule.js', title: 'Tham lam: Chọn tối đa công việc không chồng lấn', level: 'Dễ', lessons: ['d13'],
          brief: 'Cho danh sách các khoảng thời gian intervals dạng [[start, end], ...]. Hai công việc [s1, e1] và [s2, e2] không chồng lấn nếu s2 >= e1. Viết hàm maxActivities(intervals) trả về số lượng công việc nhiều nhất có thể thực hiện.',
          steps: [
            'Tạo bản sao và sắp xếp intervals tăng dần theo thời điểm kết thúc end (a[1] - b[1]).',
            'Duyệt qua danh sách đã sắp xếp, lưu lastEnd = -Infinity.',
            'Nếu start >= lastEnd thì chọn công việc này (count++, lastEnd = end).',
          ],
          hint: 'const sorted = [...intervals].sort((a, b) => a[1] - b[1]);',
          starter: 'function maxActivities(intervals) {\n  \n}\n',
          tests: [
            ['maxActivities([[1, 3], [2, 4], [3, 5], [0, 6], [5, 7], [8, 9]])', 4],
            ['maxActivities([[1, 10], [2, 3], [4, 5], [6, 7]])', 3],
            ['maxActivities([])', 0],
          ],
          solution: `function maxActivities(intervals) {
  const sorted = [...intervals].sort((a, b) => a[1] - b[1]);
  let count = 0, lastEnd = -Infinity;
  for (const [s, e] of sorted) {
    if (s >= lastEnd) {
      count++;
      lastEnd = e;
    }
  }
  return count;
}`,
        },
        {
          id: 'dsa-dp-knapsack', file: 'knapsack.js', title: 'Quy hoạch động: Bài toán Cái túi 0/1 & Dãy con tăng LIS', level: 'Vừa', lessons: ['d14', 'd15', 'd16'],
          brief: 'Viết hàm knapsack01(weights, values, W) trả về tổng giá trị lớn nhất chọn được từ các đồ vật (mỗi vật chọn tối đa 1 lần) sao cho tổng trọng lượng không vượt quá W.',
          steps: [
            'Tạo mảng 1 chiều dp = new Array(W + 1).fill(0).',
            'Với từng đồ vật i: duyệt NGƯỢC j từ W xuống weights[i].',
            'Cập nhật dp[j] = Math.max(dp[j], dp[j - weights[i]] + values[i]).',
            'Trả về dp[W].',
          ],
          hint: 'Nhớ duyệt ngược: for (let j = W; j >= w; j--) để một đồ vật không bị chọn lặp 2 lần!',
          starter: 'function knapsack01(weights, values, W) {\n  \n}\n',
          tests: [
            ['knapsack01([2, 3, 4, 5], [3, 4, 5, 8], 5)', 8],
            ['knapsack01([1, 3, 4, 5], [1, 4, 5, 7], 7)', 9],
            ['knapsack01([10, 20], [100, 200], 5)', 0],
          ],
          solution: `function knapsack01(weights, values, W) {
  const dp = new Array(W + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const w = weights[i], v = values[i];
    for (let j = W; j >= w; j--) {
      dp[j] = Math.max(dp[j], dp[j - w] + v);
    }
  }
  return dp[W];
}`,
        },
      ],
    },

    /* ---------------- 06 · Stack, Queue & Priority Queue ---------------- */
    dm6: {
      quiz: [
        { q: 'Ngăn xếp (Stack) và Hàng đợi (Queue) lần lượt hoạt động theo nguyên tắc nào?',
          options: ['Stack: LIFO (Vào sau ra trước) · Queue: FIFO (Vào trước ra trước)', 'Stack: FIFO · Queue: LIFO', 'Cả hai đều là FIFO', 'Cả hai đều lấy phần tử lớn nhất ra trước'],
          answer: 0, explain: 'Stack giống chồng đĩa (đặt vào đỉnh, lấy từ đỉnh - LIFO); Queue giống xếp hàng mua vé (đến trước phục vụ trước - FIFO).' },
        { q: 'Độ phức tạp thời gian của kỹ thuật Ngăn xếp đơn điệu (Monotonic Stack) để tìm Next Greater Element cho cả N phần tử là bao nhiêu?',
          options: ['O(N²)', 'O(N)', 'O(N log N)', 'O(1)'],
          answer: 1, explain: 'Dù có vòng lặp while bên trong vòng for, mỗi phần tử chỉ được push vào Stack đúng 1 lần và pop ra tối đa 1 lần, tổng tối đa 2N thao tác = O(N)!' },
        { q: 'Để tìm giá trị lớn nhất của mọi cửa sổ trượt kích thước K trên mảng N phần tử trong O(N), cấu trúc nào phù hợp nhất?',
          options: ['Hàng đợi hai đầu đơn điệu giảm (Monotonic Deque)', 'Mảng cộng dồn', 'Sắp xếp lại mỗi cửa sổ', 'Cây tìm kiếm nhị phân không cân bằng'],
          answer: 0, explain: 'Deque lưu chỉ số các ứng viên giảm dần: loại phần tử nhỏ hơn ở cuối và loại chỉ số trôi khỏi cửa sổ ở đầu trong O(1) trung bình.' },
        { q: 'Thao tác thêm phần tử (push) và lấy phần tử ưu tiên cao nhất (pop) trên Hàng đợi ưu tiên (Binary Heap / priority_queue) có độ phức tạp bao nhiêu?',
          options: ['O(1) cho cả hai', 'O(log N) cho push và O(log N) cho pop (xem đỉnh top() là O(1))', 'O(N) cho cả hai', 'O(N log N) cho mỗi lần push'],
          answer: 1, explain: 'Cây Binary Heap cao log₂(N) nên thao tác vun đống khi thêm/xoá mất O(log N), còn đọc phần tử gốc ở đỉnh mất O(1).' },
        { q: 'Trong C++ STL, std::priority_queue<int> mặc định ưu tiên phần tử nào ở đỉnh (top)?',
          options: ['Phần tử NHỎ nhất (Min-Heap)', 'Phần tử LỚN nhất (Max-Heap)', 'Phần tử được thêm đầu tiên', 'Phần tử ở giữa'],
          answer: 1, explain: 'Mặc định là Max-Heap; muốn tạo Min-Heap (như khi cài Dijkstra) ta khai báo priority_queue<int, vector<int>, greater<int>>.' },
      ],
      tasks: [
        {
          id: 'dsa-valid-parens', file: 'brackets.js', title: 'Stack: Kiểm tra dãy ngoặc hợp lệ', level: 'Dễ', lessons: ['d17'],
          brief: 'Viết hàm isValidBrackets(s) kiểm tra chuỗi chỉ gồm các ký tự "(", ")", "[", "]", "{", "}" có đóng mở đúng thứ tự hay không.',
          steps: [
            'Dùng mảng stack = [].',
            'Gặp ngoặc mở thì đẩy vào stack; gặp ngoặc đóng thì pop đỉnh stack ra kiểm tra có khớp cặp không.',
            'Cuối cùng chuỗi hợp lệ khi và chỉ khi stack.length === 0.',
          ],
          hint: 'Tạo bảng ánh xạ const pair = { ")": "(", "]": "[", "}": "{" };',
          starter: 'function isValidBrackets(s) {\n  \n}\n',
          tests: [
            ["isValidBrackets('([]){}')", true],
            ["isValidBrackets('([)]')", false],
            ["isValidBrackets('(((')", false],
            ["isValidBrackets('')", true],
          ],
          solution: `function isValidBrackets(s) {
  const pair = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (!pair[ch]) stack.push(ch);
    else if (stack.pop() !== pair[ch]) return false;
  }
  return stack.length === 0;
}`,
        },
        {
          id: 'dsa-next-greater', file: 'monotonic_stack.js', title: 'Monotonic Stack: Phần tử lớn hơn đầu tiên bên phải', level: 'Vừa', lessons: ['d17', 'd18'],
          brief: 'Cho mảng nums, viết hàm nextGreaterElements(nums) trả về mảng kết quả res, trong đó res[i] là phần tử đầu tiên bên phải lớn hơn hẳn nums[i] (nếu không có thì ghi -1). Độ phức tạp yêu cầu: O(N).',
          steps: [
            'Khởi tạo res = new Array(nums.length).fill(-1) và stack = [] lưu CHỈ SỐ các phần tử đang chờ tìm phần tử lớn hơn.',
            'Duyệt i từ 0 đến nums.length - 1: chừng nào stack không rỗng và nums[i] > nums[stack.at(-1)], pop idx ra và gán res[idx] = nums[i].',
            'Đẩy i vào stack.',
          ],
          hint: 'Stack lưu chỉ số i (không phải giá trị) để gán trực tiếp res[stack.pop()] = nums[i].',
          starter: 'function nextGreaterElements(nums) {\n  \n}\n',
          tests: [
            ['nextGreaterElements([2, 1, 2, 4, 3])', [4, 2, 4, -1, -1]],
            ['nextGreaterElements([7, 5, 3, 1])', [-1, -1, -1, -1]],
            ['nextGreaterElements([1, 3, 2, 4])', [3, 4, 4, -1]],
          ],
          solution: `function nextGreaterElements(nums) {
  const res = new Array(nums.length).fill(-1);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      res[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return res;
}`,
        },
      ],
    },

    /* ---------------- 07 · Lý thuyết Đồ thị ---------------- */
    dm7: {
      quiz: [
        { q: 'Để tìm đường đi NGẮN NHẤT (ít cạnh nhất) trên đồ thị KHÔNG trọng số (hoặc trên lưới ô vuông 0/1), thuật toán nào đảm bảo tối ưu trong O(V + E)?',
          options: ['DFS (Tìm kiếm theo chiều sâu)', 'BFS (Tìm kiếm theo chiều rộng dùng Queue)', 'Kruskal', 'Sắp xếp Topo'],
          answer: 1, explain: 'BFS lan truyền theo từng lớp khoảng cách 0, 1, 2... nên lần đầu tiên chạm tới đỉnh đích chắc chắn là đường đi ít bước nhất.' },
        { q: 'Với đồ thị thưa có V = 10⁵ đỉnh và E = 2×10⁵ cạnh, cách biểu diễn nào tiết kiệm bộ nhớ và duyệt hiệu quả nhất?',
          options: ['Ma trận kề V × V', 'Danh sách kề (Adjacency List: vector<int> adj[V])', 'Ma trận liên thuộc V × E', 'Lưu chuỗi văn bản'],
          answer: 1, explain: 'Ma trận kề 10⁵ × 10⁵ tốn 10¹⁰ ô nhớ (~40 GB RAM → tràn bộ nhớ MLE ngay); danh sách kề chỉ tốn O(V + E) ô nhớ.' },
        { q: 'Khi kết hợp cả hai kỹ thuật tối ưu "Nén đường đi" (Path Compression) và "Gộp theo kích thước/hạng" (Union by Size/Rank), mỗi thao tác Find/Union trên cấu trúc DSU có độ phức tạp trung bình xấp xỉ bao nhiêu?',
          options: ['O(N)', 'O(α(N)) ≈ O(1) (hàm Ackermann ngược, gần như hằng số)', 'O(√N)', 'O(N log N)'],
          answer: 1, explain: 'α(N) ≤ 4 với mọi N thực tế, giúp Kruskal chỉ mất thời gian ở bước sắp xếp danh sách cạnh O(E log E).' },
        { q: 'Thuật toán Dijkstra tiêu chuẩn KHÔNG đảm bảo kết quả đúng khi đồ thị có đặc điểm nào?',
          options: ['Đồ thị có chu trình', 'Đồ thị có cạnh mang trọng số ÂM', 'Đồ thị không liên thông', 'Đồ thị có hướng'],
          answer: 1, explain: 'Dijkstra giả định khi chốt đỉnh có khoảng cách nhỏ nhất trong Heap thì không thể có đường vòng nào ngắn hơn; cạnh âm phá vỡ giả định này (phải dùng Bellman-Ford).' },
        { q: 'Sắp xếp Topo (Topological Sort) chỉ áp dụng được cho loại đồ thị nào?',
          options: ['Đồ thị có hướng không có chu trình (DAG - Directed Acyclic Graph)', 'Mọi đồ thị vô hướng', 'Đồ thị đầy đủ có chu trình', 'Chỉ cây nhị phân'],
          answer: 0, explain: 'Nếu đồ thị có hướng chứa chu trình (A phụ thuộc B và B lại phụ thuộc A), không tồn tại thứ tự tuyến tính hợp lệ.' },
      ],
      tasks: [
        {
          id: 'dsa-bfs-grid', file: 'bfs_grid.js', title: 'BFS trên lưới: Đường đi ngắn nhất trong mê cung', level: 'Vừa', lessons: ['d19', 'd20'],
          brief: 'Cho lưới nhị phân grid kích thước m × n (0 là ô trống đi được, 1 là tường). Mỗi bước được đi sang 4 ô kề cạnh (lên, xuống, trái, phải). Viết hàm shortestPathGrid(grid) trả về số bước ít nhất đi từ (0, 0) đến (m - 1, n - 1), hoặc -1 nếu không có đường.',
          steps: [
            'Kiểm tra nếu ô đầu (0, 0) hoặc ô đích (m-1, n-1) là 1 thì trả về -1 ngay.',
            'Khởi tạo hàng đợi queue = [[0, 0, 0]] (hàng, cột, số bước) và đánh dấu đã thăm.',
            'Lặp lấy từ đầu hàng đợi, nếu chạm đích thì trả về số bước; ngược lại đẩy 4 ô kề hợp lệ chưa thăm vào queue.',
          ],
          hint: '4 hướng di chuyển: const dirs = [[1,0], [-1,0], [0,1], [0,-1]]; nhớ đánh dấu đã thăm NGAY KHI đẩy vào queue để không bị trùng!',
          starter: 'function shortestPathGrid(grid) {\n  \n}\n',
          tests: [
            ['shortestPathGrid([[0, 0, 0], [1, 1, 0], [0, 0, 0]])', 4],
            ['shortestPathGrid([[0, 1], [1, 0]])', -1],
            ['shortestPathGrid([[1]])', -1],
            ['shortestPathGrid([[0]])', 0],
          ],
          solution: `function shortestPathGrid(grid) {
  const m = grid.length, n = grid[0].length;
  if (grid[0][0] === 1 || grid[m - 1][n - 1] === 1) return -1;
  const vis = Array.from({ length: m }, () => new Uint8Array(n));
  const q = [[0, 0, 0]];
  vis[0][0] = 1;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  for (let head = 0; head < q.length; head++) {
    const [r, c, d] = q[head];
    if (r === m - 1 && c === n - 1) return d;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && !vis[nr][nc] && grid[nr][nc] === 0) {
        vis[nr][nc] = 1;
        q.push([nr, nc, d + 1]);
      }
    }
  }
  return -1;
}`,
        },
        {
          id: 'dsa-dsu-components', file: 'dsu.js', title: 'Disjoint Set Union (DSU): Đếm thành phần liên thông', level: 'Vừa', lessons: ['d21', 'd22'],
          brief: 'Cho đồ thị vô hướng gồm n đỉnh (đánh số 0..n-1) và danh sách cạnh edges = [[u, v], ...]. Viết hàm countComponents(n, edges) dùng cấu trúc DSU (Union-Find) trả về số thành phần liên thông.',
          steps: [
            'Khởi tạo parent[i] = i cho mọi i từ 0..n-1 và biến components = n.',
            'Viết hàm find(x) có nén đường đi: return parent[x] === x ? x : (parent[x] = find(parent[x])).',
            'Với mỗi cạnh [u, v]: nếu find(u) !== find(v) thì nối chúng lại và giảm components đi 1.',
          ],
          hint: 'Mỗi lần gộp thành công 2 tập hợp rời nhau, số thành phần liên thông giảm đi đúng 1.',
          starter: 'function countComponents(n, edges) {\n  \n}\n',
          tests: [
            ['countComponents(5, [[0, 1], [1, 2], [3, 4]])', 2],
            ['countComponents(5, [[0, 1], [1, 2], [2, 3], [3, 4]])', 1],
            ['countComponents(4, [])', 4],
          ],
          solution: `function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = x => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let comps = n;
  for (const [u, v] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      comps--;
    }
  }
  return comps;
}`,
        },
      ],
    },

    /* ---------------- 08 · Cây nhị phân, Fenwick & Segment Tree ---------------- */
    dm8: {
      quiz: [
        { q: 'Phép duyệt nào trên Cây tìm kiếm nhị phân (Binary Search Tree - BST) luôn cho ra dãy các khóa theo thứ tự TĂNG DẦN?',
          options: ['Preorder (Gốc → Trái → Phải)', 'Inorder (Trái → Gốc → Phải)', 'Postorder (Trái → Phải → Gốc)', 'Level-order (Theo từng mức BFS)'],
          answer: 1, explain: 'Trên BST, mọi nút cây con trái < nút gốc < mọi nút cây con phải, nên duyệt Trái → Gốc → Phải (Inorder) luôn in dãy tăng dần.' },
        { q: 'Trong Cây Fenwick (Binary Indexed Tree - BIT, đánh chỉ số từ 1), phép toán bit nào trích ra giá trị của bit 1 thấp nhất của chỉ số i?',
          options: ['i & (i - 1)', 'i & (-i)', 'i ^ (-i)', 'i >> 1'],
          answer: 1, explain: 'Trong biểu diễn bù 2, (-i) = (~i + 1) nên i & (-i) giữ lại đúng bit 1 cuối cùng. Khi update ta cộng i += i & -i; khi query tổng tiền tố ta trừ i -= i & -i.' },
        { q: 'Khi cài đặt Cây phân đoạn (Segment Tree) bằng mảng cho dãy N phần tử, kích thước mảng cây thường cần khai báo tối thiểu bao nhiêu để không bị tràn chỉ số?',
          options: ['N + 1', '2 * N', '4 * N', 'N * N'],
          answer: 2, explain: 'Khi N không phải luỹ thừa của 2, cây nhị phân đầy đủ bao phủ N lá có thể dùng tới gần 4N chỉ số nút.' },
        { q: 'So với Mảng cộng dồn tĩnh (Prefix Sum), ưu điểm vượt trội của Cây Fenwick và Segment Tree là gì?',
          options: ['Xử lý xen kẽ cả thao tác CẬP NHẬT giá trị và TRUY VẤN đoạn đều trong O(log N) (Prefix Sum cập nhật mất O(N))', 'Không tốn bộ nhớ', 'Truy vấn trong O(1) và cập nhật trong O(1)', 'Không cần đánh chỉ số mảng'],
          answer: 0, explain: 'Khi mảng thay đổi liên tục xen kẽ truy vấn (Dynamic Range Queries), Fenwick Tree và Segment Tree đạt O(log N) cho cả hai thao tác.' },
        { q: 'Kỹ thuật Lazy Propagation trên Segment Tree dùng để giải quyết bài toán nào trong O(log N)?',
          options: ['Chỉ cập nhật 1 phần tử đơn lẻ', 'Cập nhật đồng loạt trên cả một ĐOẠN [L, R] (ví dụ cộng thêm X cho mọi phần tử từ L đến R)', 'Sắp xếp mảng', 'Tìm chu trình trên đồ thị'],
          answer: 1, explain: 'Lazy Propagation trì hoãn việc đẩy giá trị cập nhật xuống các nút con cho tới khi thực sự cần đi sâu vào nhánh đó.' },
      ],
      tasks: [
        {
          id: 'dsa-bst-validate', file: 'bst.js', title: 'Kiểm tra Cây tìm kiếm nhị phân hợp lệ (Validate BST)', level: 'Vừa', lessons: ['d23', 'd24'],
          brief: 'Cho cây nhị phân biểu diễn dạng object { val, left, right } (cây rỗng là null). Viết hàm isValidBST(root) kiểm tra cây có thoả mãn tính chất BST nghiêm ngặt (mọi khóa bên trái < root.val < mọi khóa bên phải ở mọi tầng) hay không.',
          steps: [
            'Truyền khoảng giới hạn hợp lệ (min, max) đệ quy xuống từng nút, ban đầu là (-Infinity, Infinity).',
            'Nếu root === null trả về true.',
            'Nếu root.val <= min || root.val >= max trả về false.',
            'Đệ quy kiểm tra nhánh trái với (min, root.val) VÀ nhánh phải với (root.val, max).',
          ],
          hint: 'Chỉ so sánh root với con trực tiếp là CHƯA ĐỦ; phải truyền cận (min, max) xuống toàn bộ cây con!',
          starter: 'function isValidBST(root, min = -Infinity, max = Infinity) {\n  \n}\n',
          tests: [
            ['isValidBST({ val: 5, left: { val: 3, left: null, right: null }, right: { val: 8, left: null, right: null } })', true],
            ['isValidBST({ val: 5, left: { val: 1, left: null, right: null }, right: { val: 4, left: { val: 3, left: null, right: null }, right: { val: 6, left: null, right: null } } })', false],
            ['isValidBST({ val: 2, left: { val: 2, left: null, right: null }, right: null })', false],
            ['isValidBST(null)', true],
          ],
          solution: `function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}`,
        },
        {
          id: 'dsa-fenwick-bit', file: 'fenwick.js', title: 'Cài đặt Cây Fenwick (BIT): Cập nhật & Truy vấn tổng đoạn', level: 'Khó', lessons: ['d25', 'd26'],
          brief: 'Cho mảng ban đầu toàn số 0 kích thước n (đánh chỉ số 1..n) và danh sách thao tác ops: ["add", idx, delta] cộng thêm delta vào vị trí idx; ["sum", L, R] truy vấn tổng đoạn [L..R]. Viết hàm processFenwickQueries(n, ops) trả về mảng kết quả của các thao tác "sum" trong O(log N) mỗi truy vấn.',
          steps: [
            'Tạo mảng bit = new Array(n + 1).fill(0).',
            'Hàm add(i, delta): lặp for (; i <= n; i += i & -i) bit[i] += delta.',
            'Hàm prefix(i): lặp for (; i > 0; i -= i & -i) s += bit[i].',
            'Tổng đoạn [L, R] bằng prefix(R) - prefix(L - 1).',
          ],
          hint: 'i & -i lấy bit 1 thấp nhất của chỉ số 1-indexed i.',
          starter: 'function processFenwickQueries(n, ops) {\n  \n}\n',
          tests: [
            ["processFenwickQueries(5, [['add', 1, 3], ['add', 3, 5], ['add', 5, 2], ['sum', 1, 5], ['sum', 2, 4], ['add', 3, -2], ['sum', 1, 3]])", [10, 5, 6]],
            ["processFenwickQueries(4, [['sum', 1, 4], ['add', 2, 10], ['sum', 2, 2]])", [0, 10]],
          ],
          solution: `function processFenwickQueries(n, ops) {
  const bit = new Array(n + 1).fill(0);
  const add = (i, delta) => {
    for (; i <= n; i += i & -i) bit[i] += delta;
  };
  const prefix = i => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  };

  const out = [];
  for (const op of ops) {
    if (op[0] === 'add') add(op[1], op[2]);
    else out.push(prefix(op[2]) - prefix(op[1] - 1));
  }
  return out;
}`,
        },
      ],
    },
  };
})();
