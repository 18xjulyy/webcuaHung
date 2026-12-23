/* =========================================================
   KHÓA HỌC 6: ADOBE PHOTOSHOP — THIẾT KẾ, TÁCH NỀN & RETOUCH THỰC CHIẾN
   Tuyển chọn & xác thực từ các khóa học miễn phí tốt nhất:
   - Tiếng Việt: Thùy Uyên Training, Hoàng Phúc Photo, Tự Học Đồ Họa, Design AZ, Huy Quần Hoa
   - Quốc tế: PiXimperfect (Unmesh Dinda), Envato Tuts+ (Daniel Walter Scott), Gareth David Studio, PHLEARN
   - Tài liệu & File mẫu .PSD chính hãng: Adobe Learn (helpx.adobe.com/photoshop/tutorials.html)
   ========================================================= */
(function () {
  const yt = (id, dur, channel, label = 'Bài giảng') => ({ src: 'yt', id, dur, channel, label });
  const link = (title, url, site) => ({ title, url, site });

  window.PS_COURSE = {
    id: 'photoshop',
    badge: 'PS',
    hue: 208,
    title: 'Adobe Photoshop Từ A–Z',
    shortTitle: 'Adobe Photoshop',
    subtitle: '6 chặng · 18 buổi chọn lọc (Thùy Uyên · Hoàng Phúc · PiXimperfect · Envato)',
    homeUrl: 'https://helpx.adobe.com/photoshop/tutorials.html',
    homeUrlTitle: 'Cổng hướng dẫn & File thực hành .PSD chính thức Adobe Learn',
    homeUrlSub: 'helpx.adobe.com · Kèm video Tiếng Việt & Quốc tế chuẩn Adobe',

    modules: [
      {
        id: 'psm1', hue: 208, title: 'Nền tảng Giao diện, Hệ màu, Layer & Smart Object',
        desc: 'Làm chủ không gian làm việc, thông số DPI / Hệ màu, quản lý Layer và tư duy chỉnh sửa không phá hủy (Non-Destructive).',
        lessons: [
          {
            n: 'ps1', num: 1, title: 'Nhập môn Photoshop, Giao diện & Thông số File chuẩn',
            tags: ['Workspace', 'RGB vs CMYK', 'DPI/PPI', 'Crop'],
            desc: 'Thiết lập không gian làm việc tối ưu, phân biệt ảnh Raster vs Vector, thông số tạo file cho Web (72 PPI, sRGB) khác với In ấn (300 PPI, CMYK) và quy tắc Crop bố cục 1/3.',
            videos: [
              yt('JaBopQxaPfc', '2:36:29', 'Tự Học Đồ Họa', 'Tiếng Việt · Cấp tốc 15 chuyên đề'),
              yt('GSySkyPtjEc', '8:27', 'Thùy Uyên Training', 'Bài 01 · Phương pháp học & Cài đặt'),
              yt('vYDs779mZOM', '5:50', 'Huy Quần Hoa', 'Công cụ Crop & Bố cục ảnh'),
              yt('IyR_uYsRdPs', '3:07:02', 'Envato Tuts+ · Dan Scott', 'English · Full Beginner Course'),
              yt('N24fIAwkchk', '12:07', 'Gareth David Studio', 'Ep 01 · Interface Introduction'),
            ],
            links: [
              link('Làm quen giao diện & công cụ cơ bản kèm file .PSD mẫu', 'https://helpx.adobe.com/photoshop/using/workspace-basics.html', 'Adobe HelpX'),
              link('Bảng tra cứu toàn bộ Phím tắt mặc định trong Photoshop', 'https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps2', num: 2, title: 'Làm chủ Layers Panel & Tổ chức cây Layer chuyên nghiệp',
            tags: ['Layers', 'Groups', 'Opacity vs Fill'],
            desc: 'Hiểu bản chất từng loại Layer (Pixel, Adjustment, Type, Shape, Smart Object), gom nhóm theo cấu trúc chuẩn Studio, khóa Layer và sự khác biệt cốt lõi giữa Opacity và Fill.',
            videos: [
              yt('aIywl3osyto', '25:56', 'Thùy Uyên Training', 'Bài 14 · Layers & Thao tác cốt lõi'),
              yt('0NzVNgOmaAk', '21:02', 'Thùy Uyên Training', 'Bài 15 · Làm chủ bảng Layers Panel'),
              yt('WB-hgplFjO8', '11:59', 'Thùy Uyên Training', 'Bài 16 · Phân loại các dòng Layers'),
              yt('lgIFyMd_TzE', '38:28', 'PHLEARN', '30 Days of Photoshop · Day 1 Tour'),
            ],
            links: [
              link('Thực hành cơ bản về Layer & thứ tự xếp chồng (kèm file mẫu)', 'https://helpx.adobe.com/photoshop/how-to/ps-basics-fundamentals.html', 'Adobe Learn'),
            ],
          },
          {
            n: 'ps3', num: 3, title: 'Smart Objects — Trái tim của quy trình Non-Destructive',
            tags: ['Smart Object', 'Smart Filters', 'Non-Destructive'],
            desc: 'Vì sao thu nhỏ rồi phóng to ảnh thường bị vỡ nát còn Smart Object thì giữ nguyên độ nét gốc? Ứng dụng Smart Filters và Linked Smart Objects để thiết kế Mockup chuyên nghiệp.',
            videos: [
              yt('fDFMt5icRgI', '11:57', 'PiXimperfect', 'Nền tảng Layers, Masks & Smart Objects'),
              yt('3YkIzg2CUFQ', '43:23', 'PiXimperfect', 'Toàn tập Smart Objects từ A–Z'),
              yt('NNkGiab2dWU', '2:06:32', 'Bring Your Own Laptop', 'Masterclass thực hành Non-Destructive'),
            ],
            links: [
              link('Hướng dẫn sử dụng Smart Objects & Smart Filters chính thức', 'https://helpx.adobe.com/photoshop/using/create-smart-objects.html', 'Adobe HelpX'),
            ],
          },
        ],
      },

      {
        id: 'psm2', hue: 194, title: 'Vùng chọn, Pen Tool, Layer Mask & Tách tóc',
        desc: 'Tách nền sạch đến từng sợi tóc mà không làm mất một pixel gốc nào nhờ bộ đôi Pen Tool, Select & Mask và Layer Mask.',
        lessons: [
          {
            n: 'ps4', num: 4, title: 'Hệ thống công cụ Vùng chọn & Luminosity Selection',
            tags: ['Marquee', 'Lasso', 'Selection', 'Feather'],
            desc: 'Nguyên lý vùng chọn (marching ants), phép cộng/trừ/giao vùng chọn (Shift / Alt), làm mềm biên Feather và kỹ thuật chọn riêng vùng sáng/trung tính/tối.',
            videos: [
              yt('Td--cblzCGg', '19:27', 'Thùy Uyên Training', 'Bài 12 · Khái niệm Vùng chọn, Marquee & Lasso'),
              yt('KL4zFomSOeQ', '10:52', 'Thùy Uyên Training', 'Tạo vùng chọn Highlight, Midtone & Shadow'),
            ],
            links: [
              link('Các công cụ tạo vùng chọn nhanh (Object Selection, Quick Selection)', 'https://helpx.adobe.com/photoshop/using/making-quick-selections.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps5', num: 5, title: 'Chinh phục Pen Tool — Tách sản phẩm cạnh sắc tuyệt đối',
            tags: ['Pen Tool', 'Bezier Path', 'Vector Mask'],
            desc: 'Điều khiển tay đòn tiếp tuyến (Anchor Points & Handles) bằng phím Alt/Ctrl để cắt sản phẩm thương mại (giày, chai lọ, ô tô) mượt mà không răng cưa.',
            videos: [
              yt('GiooUczoROk', '25:53', 'Thùy Uyên Training', 'Bài 20 · Toàn tập Pen Tool tiếng Việt'),
              yt('ndpA7q8gyWU', '10:56', 'Thùy Uyên Training', 'Thực hành nhanh Pen Tool'),
              yt('5kAQUNFZJXY', '31:34', 'PiXimperfect', 'Master the Pen Tool in 30 Minutes'),
            ],
            links: [
              link('Trò chơi luyện điều khiển tay đòn Pen Tool trực tuyến miễn phí', 'https://bezier.method.ac/', 'The Bézier Game'),
            ],
          },
          {
            n: 'ps6', num: 6, title: 'Layer Mask & Clipping Mask (Xóa bỏ thói quen dùng tẩy Eraser)',
            tags: ['Layer Mask', 'Clipping Mask', 'Black & White'],
            desc: 'Quy tắc vàng “Màu đen ẩn đi – Màu trắng hiện lại – Màu xám bán trong suốt” trên Layer Mask và cách lồng ảnh vào khung chữ/khung hình bằng Clipping Mask (Alt + Click).',
            videos: [
              yt('edqIsvtnzp4', '23:53', 'Thùy Uyên Training', 'Bài 30 · Cách sử dụng Layer Mask'),
              yt('dLJAw-hEzpM', '26:21', 'Thùy Uyên Training', 'Bài 28 · Làm chủ Clipping Mask'),
            ],
            links: [
              link('Tài liệu thực hành Layer Mask & Vector Mask chuẩn Adobe', 'https://helpx.adobe.com/photoshop/using/masking-layers.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps7', num: 7, title: 'Tách tóc rối, lông thú & vật thể phức tạp với Select and Mask',
            tags: ['Select and Mask', 'Refine Hair', 'Color Range'],
            desc: 'Sử dụng Refine Edge Brush, khử viền ám màu nền cũ bằng Decontaminate Colors và mẹo kết hợp Color Range để giữ trọn những sợi tóc tơ mảnh nhất.',
            videos: [
              yt('jq__8vtE3Oc', '22:07', 'Thùy Uyên Training', 'Bài 32 · Quick Mask & Select and Mask'),
              yt('sNyi-sWqFVM', '20:13', 'Thùy Uyên Training', 'Thực hành tách tóc chuyên nghiệp'),
              yt('WSfSs9wmbO8', '16:13', 'PiXimperfect', 'Giải pháp tách tóc sạch trên nền phức tạp'),
              yt('8nk1KkLn3CM', '19:19', 'PiXimperfect', 'Tách tóc siêu nét bằng Color Range'),
            ],
            links: [
              link('Không gian làm việc Select and Mask chuyên sâu', 'https://helpx.adobe.com/photoshop/using/select-mask.html', 'Adobe HelpX'),
            ],
          },
        ],
      },

      {
        id: 'psm3', hue: 262, title: 'Ánh sáng, 27 Chế độ Hòa trộn (Blend Modes) & Blend màu',
        desc: 'Kiểm soát hoàn toàn dải tương phản (Dynamic Range), hòa trộn ánh sáng vật lý và phối màu điện ảnh bằng Curves & Camera Raw.',
        lessons: [
          {
            n: 'ps8', num: 8, title: 'Làm chủ Levels & Curves Adjustment Layer từ gốc',
            tags: ['Curves', 'Levels', 'Histogram', 'RGB Channels'],
            desc: 'Đọc biểu đồ Histogram, kéo đường S-Curve tạo chiều sâu tương phản, cân bằng trắng bằng Eyedropper và can thiệp từng kênh màu Red / Green / Blue độc lập.',
            videos: [
              yt('Bvyiydd2dMc', '22:58', 'PiXimperfect', 'Master Curves from Start to Finish'),
              yt('NsXzzCuKrdw', '6:08', 'PiXimperfect', 'Khi nào dùng Levels, khi nào dùng Curves?'),
            ],
            links: [
              link('Hướng dẫn biểu đồ Curves & Tonal Range chính thức', 'https://helpx.adobe.com/photoshop/using/curves-adjustment.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps9', num: 9, title: 'Khoa học đằng sau 27 Chế độ Hòa trộn (Blend Modes)',
            tags: ['Multiply', 'Screen', 'Overlay', 'Blend If'],
            desc: 'Không cần học vẹt 27 chế độ: chia thành 6 nhóm logic (Darken/Multiply khử trắng, Lighten/Screen khử đen, Contrast/Overlay khử xám 50%, Inversion, Component) kèm thanh trượt Blend If quyền năng.',
            videos: [
              yt('i1D9ijh3_-I', '42:12', 'PiXimperfect', 'The Science of All 27 Blend Modes'),
              yt('RMfqfpK8chY', '48:48', 'PiXimperfect', 'Blend Modes Masterclass thực chiến'),
            ],
            links: [
              link('Mô tả toán học & ví dụ minh họa của từng Blend Mode', 'https://helpx.adobe.com/photoshop/using/blending-modes.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps10', num: 10, title: 'Blend màu thực chiến & Cinematic Grading với Camera Raw',
            tags: ['Camera Raw', 'Color Grading', 'Cinematic'],
            desc: 'Biến Camera Raw thành phòng tối kỹ thuật số ngay trên layer Smart Object: cân chỉnh Color Mixer (HSL), Color Grading 3 vùng (Shadows/Midtones/Highlights) và Masking dẫn hướng thị giác.',
            videos: [
              yt('1JTel1pwhPU', '12:13', 'Hoàng Phúc Photo', 'Blend màu cơ bản & Tạo độ sâu cho ảnh'),
              yt('KR9M8qan0ks', '1:27:04', 'Hoàng Phúc Photo', 'Trọn bộ Blend màu Photoshop & Camera Raw'),
              yt('kZ4T7Jysr2A', '40:51', 'Hoàng Phúc Photo', 'Hiệu ứng Cinematic với Masking Camera Raw'),
            ],
            links: [
              link('Sử dụng Adobe Camera Raw như một Smart Filter trong Photoshop', 'https://helpx.adobe.com/camera-raw/using/introduction-camera-raw.html', 'Adobe HelpX'),
            ],
          },
        ],
      },

      {
        id: 'psm4', hue: 336, title: 'Retouch Chân dung Cao cấp, Xóa vật thể & Dodge & Burn',
        desc: 'Kỹ thuật hậu kỳ tạp chí thời trang: dọn sạch chi tiết thừa, làm đều màu da mà vẫn giữ nguyên lỗ chân lông tự nhiên.',
        lessons: [
          {
            n: 'ps11', num: 11, title: 'Xóa vật thể thừa, dây điện & tách người khỏi khung hình',
            tags: ['Spot Healing', 'Clone Stamp', 'Content-Aware'],
            desc: 'Phối hợp Spot Healing Brush, Patch Tool, Content-Aware Fill và Clone Stamp trên Layer rỗng (`Sample All Layers`) để dọn sạch hậu cảnh tự nhiên không để lại vệt bệt.',
            videos: [
              yt('GtqksMpRX2A', '7:47', 'Hoàng Phúc Photo', '3 Cách xóa vật thể hiệu quả & nhanh nhất'),
              yt('9ywWwT1ZO0A', '5:40', 'Thùy Uyên Training', 'Xóa vật thể thừa ra khỏi hình'),
              yt('xe7jmosXQR4', '9:15', 'Thùy Uyên Training', 'Xóa người ra khỏi khung cảnh'),
            ],
            links: [
              link('Kỹ thuật Retouch & phục chế khuyết điểm ảnh trên Adobe HelpX', 'https://helpx.adobe.com/photoshop/using/retouching-repairing-images.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps12', num: 12, title: 'Xóa mụn & Làm mịn da giữ nguyên hạt da (Frequency Separation)',
            tags: ['Frequency Separation', 'High Pass', 'Mixer Brush'],
            desc: 'Tách bức ảnh thành 2 tần số độc lập: lớp Tần số thấp (màu sắc & chuyển sáng) và lớp Tần số cao (chi tiết lỗ chân lông & sợi tóc) để xử lý da mịn đều như tạp chí mà không bị giả.',
            videos: [
              yt('yUxYYerXWTw', '16:58', 'Hoàng Phúc Photo', 'Xóa mụn, làm mịn da & cân chỉnh màu môi'),
              yt('uZ_7ZIcFwss', '13:38', 'Hoàng Phúc Photo', 'Quy trình chỉnh da mặt nhanh chuẩn Studio'),
              yt('bMkoCQA0o4o', '12:54', 'PiXimperfect', 'Modern Frequency Separation dễ áp dụng'),
              yt('Z8mnzVNaiD0', '21:19', 'PiXimperfect', 'Frequency Separation chuyên sâu với Mixer Brush'),
            ],
            links: [
              link('Kho ảnh chân dung RAW/JPG chất lượng cao miễn phí để tập Retouch', 'https://unsplash.com/s/photos/studio-portrait', 'Unsplash'),
            ],
          },
          {
            n: 'ps13', num: 13, title: 'Điêu khắc khối sáng tối khuôn mặt với Dodge & Burn',
            tags: ['Dodge & Burn', 'Curves D&B', 'Micro-Contrast'],
            desc: 'Kỹ thuật cao cấp nhất của các Retoucher chuyên nghiệp: dùng cặp lớp Curves (Sáng / Tối) kèm cọ Flow cực thấp (1–3%) để làm đều vùng da loang sáng và tôn khối gương mặt.',
            videos: [
              yt('0d_OSi_790I', '31:06', 'PiXimperfect', 'High-End Skin Retouch với Dodge & Burn'),
            ],
            links: [
              link('Nguyên lý Dodge & Burn không phá hủy (Non-Destructive)', 'https://helpx.adobe.com/photoshop/using/dodge-burn-image-areas.html', 'Adobe HelpX'),
            ],
          },
        ],
      },

      {
        id: 'psm5', hue: 26, title: 'Typography, Banner/Poster Thương mại & Ghép ảnh (Compositing)',
        desc: 'Ứng dụng trọn bộ kỹ năng vào thiết kế ấn phẩm truyền thông thực tế và cắt ghép chủ thể ăn nhập hoàn hảo với môi trường mới.',
        lessons: [
          {
            n: 'ps14', num: 14, title: 'Typography, Phân cấp thị giác chữ & Bảng Character / Paragraph',
            tags: ['Type Tool', 'Kerning', 'Tracking', 'Leading'],
            desc: 'Phân biệt Point Text vs Paragraph Text, căn chỉnh khoảng cách dòng (Leading), khoảng cách ký tự (Kerning / Tracking) và nguyên tắc chọn cặp font tương phản cho ấn phẩm.',
            videos: [
              yt('G0Bwh3NclHs', '15:15', 'Thùy Uyên Training', 'Bài 64 · Toàn tập công cụ Type Tool'),
              yt('tpBkzvBOO3E', '25:01', 'Thùy Uyên Training', 'Bài 65 · Định dạng Character & Paragraph'),
            ],
            links: [
              link('Thư viện phông chữ Tiếng Việt miễn phí chuẩn thiết kế', 'https://fonts.google.com/?subset=vietnamese', 'Google Fonts'),
            ],
          },
          {
            n: 'ps15', num: 15, title: 'Thực chiến thiết kế Banner Mỹ phẩm & Poster Quảng cáo',
            tags: ['Social Banner', 'Key Visual', 'Lighting Effects'],
            desc: 'Thực hành dựng từ trang trắng 2 dự án thương mại hoàn chỉnh: bố cục chính–phụ, xử lý bục đặt sản phẩm, ánh sáng ven (Rim Light), hiệu ứng hạt sáng và nút kêu gọi hành động (CTA).',
            videos: [
              yt('HLS9wRkLZ0M', '59:03', 'Design AZ', 'Dự án 1 · Thiết kế Banner Mỹ phẩm chuyên nghiệp'),
              yt('hCYLHns9gW8', '2:00:42', 'Design AZ', 'Dự án 2 · Thiết kế Poster Quảng cáo Ô tô Toyota'),
            ],
            links: [
              link('Cảm hứng bố cục Key Visual & Social Media Advertising xuất sắc', 'https://www.behance.net/search/projects/social%20media%20poster', 'Behance'),
            ],
          },
          {
            n: 'ps16', num: 16, title: 'Cắt ghép chuyên nghiệp (Compositing): Đồng bộ Ánh sáng, Màu & Bóng đổ',
            tags: ['Compositing', 'Color Match', 'Contact Shadow'],
            desc: '4 yếu tố quyết định ảnh ghép nhìn như chụp thật: khớp đường chân trời phối cảnh, đồng bộ Luminosity (độ sáng tối), khớp nhiệt độ màu bằng Curves Auto-Match và vẽ bóng đổ tiếp xúc 2 lớp.',
            videos: [
              yt('JUB70nMR9jE', '1:38:49', 'Thùy Uyên Training', 'Workshop · Ghép ảnh vào Background bất kỳ'),
              yt('SoWefQNcIyY', '11:57', 'PiXimperfect', 'Khớp màu chủ thể với nền trong 3 cú click'),
              yt('XUD7_JTG_BM', '26:04', 'PiXimperfect', 'Quy trình khớp sáng & màu nâng cao'),
            ],
            links: [
              link('Kho ảnh nền & tài nguyên miễn phí bản quyền thương mại', 'https://www.pexels.com/vi-vn/', 'Pexels'),
            ],
          },
        ],
      },

      {
        id: 'psm6', hue: 158, title: 'Photoshop AI, Tự động hóa Hàng loạt & Xuất bản In ấn / Web',
        desc: 'Tăng tốc gấp 10 lần với Generative Fill, Actions / Batch / ExtendScript và quy chuẩn xuất file sắc nét cho mọi nền tảng.',
        lessons: [
          {
            n: 'ps17', num: 17, title: 'Photoshop Generative Fill & Tự động hóa 1000+ ảnh bằng Actions / Batch',
            tags: ['Generative Fill', 'Actions', 'Batch Processing'],
            desc: 'Khai thác AI mở rộng khung hình, dựng bối cảnh nhanh và ghi lại chuỗi thao tác (Actions) kết hợp Image Processor / Batch để đóng dấu, chỉnh màu, resize hàng ngàn bức ảnh chỉ với 1 cú nhấp chuột.',
            videos: [
              yt('NvUZIm083P8', '16:15', 'PiXimperfect', '20 Ứng dụng thực chiến của Generative Fill'),
              yt('Dz-QZxK5XX0', '25:53', 'PiXimperfect', 'Xử lý hàng loạt 1000+ ảnh với Actions & Batch'),
            ],
            links: [
              link('Tài liệu tạo Actions & chạy Batch tự động hóa trong Photoshop', 'https://helpx.adobe.com/photoshop/using/processing-batch-files.html', 'Adobe HelpX'),
            ],
          },
          {
            n: 'ps18', num: 18, title: 'Kiểm tra chất lượng In ấn, Hệ màu sRGB/CMYK & Xuất file bàn giao',
            tags: ['Export As', 'CMYK Print', 'sRGB Web', 'Bleed'],
            desc: 'Cách kiểm tra chính xác ảnh in khổ lớn có bị vỡ hạt không, tránh lỗi sai lệch màu khi đăng Facebook/Web (Convert to sRGB) và quy chuẩn đóng gói file bàn giao cho nhà in Offset.',
            videos: [
              yt('jWdMsJyB-38', '18:19', 'Thùy Uyên Training', 'Kiểm tra kích thước khi in có bị bể hình không?'),
              yt('4IsTbuHTRCc', '42:01', 'Envato Tuts+', 'Quy trình hoàn thiện & Xuất file cho Nhiếp ảnh gia'),
            ],
            links: [
              link('Chuẩn xuất file ảnh tối ưu dung lượng & màu sắc trên Web (Export As)', 'https://helpx.adobe.com/photoshop/using/export-artboards-layers.html', 'Adobe HelpX'),
            ],
          },
        ],
      },
    ],

    resources: [
      { module: 'psm1', title: 'Cổng hướng dẫn kèm file .PSD mẫu chính hãng Adobe', name: 'helpx.adobe.com/photoshop/tutorials', url: 'https://helpx.adobe.com/photoshop/tutorials.html' },
      { module: 'psm1', title: 'Bảng tra cứu Phím tắt Photoshop (Windows & macOS)', name: 'default-keyboard-shortcuts', url: 'https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html' },
      { module: 'psm2', title: 'The Bézier Game — Luyện tay đòn Pen Tool tương tác', name: 'bezier.method.ac', url: 'https://bezier.method.ac/' },
      { module: 'psm3', title: 'Adobe Color Wheel — Phối bảng màu chuẩn thiết kế', name: 'color.adobe.com', url: 'https://color.adobe.com/create/color-wheel' },
      { module: 'psm4', title: 'Unsplash Studio Portraits — Kho ảnh gốc tập Retouch', name: 'unsplash.com', url: 'https://unsplash.com/s/photos/studio-portrait' },
      { module: 'psm5', title: 'Google Fonts Tiếng Việt — Bộ font chuẩn cho Banner/Poster', name: 'fonts.google.com', url: 'https://fonts.google.com/?subset=vietnamese' },
      { module: 'psm6', title: 'Cẩm nang lập trình tự động hóa Photoshop ExtendScript (JSX)', name: 'Photoshop Scripting Guide', url: 'https://helpx.adobe.com/photoshop/using/scripting.html' },
    ],
  };

  /* =========================================================
     BÀI TẬP CHẤM TỰ ĐỘNG & CÂU HỎI TRẮC NGHIỆM ÔN TẬP
     ========================================================= */
  window.PS_EXERCISES = {
    psm1: {
      quiz: [
        {
          q: 'Khi thiết kế một Banner đăng Facebook / Website và một Tờ rơi A4 in Offset, cặp thông số Hệ màu + Độ phân giải nào sau đây là ĐÚNG chuẩn?',
          options: [
            'Web: CMYK · 300 PPI — In ấn: RGB · 72 PPI',
            'Web: RGB (sRGB) · 72 PPI — In ấn: CMYK · 300 PPI (kèm tràn lề Bleed)',
            'Cả Web và In ấn đều dùng CMYK · 300 PPI để màu đẹp nhất',
            'Web: Lab Color · 150 PPI — In ấn: RGB · 600 PPI',
          ],
          answer: 1,
          explain: 'Màn hình kỹ thuật số phát sáng theo hệ màu cộng sRGB (hiển thị theo số lượng Pixel thực, chuẩn quy ước 72 PPI), trong khi máy in Offset trộn 4 màu mực CMYK và cần mật độ 300 PPI kèm tràn lề (Bleed 2–3mm) để nét in sắc sảo, không bị hở viền trắng khi xén.',
        },
        {
          q: 'Trong bảng Layers của Photoshop, thanh trượt "Fill" khác với "Opacity" ở điểm cốt lõi nào?',
          options: [
            'Hai thanh hoàn toàn giống nhau, chỉ khác tên gọi',
            'Opacity chỉ áp dụng cho chữ, còn Fill chỉ áp dụng cho ảnh',
            'Opacity làm mờ toàn bộ Layer (cả nội dung lẫn Layer Styles), còn Fill chỉ làm mờ ruột Layer nhưng GIỮ NGUYÊN độ đậm của hiệu ứng Layer Styles (Drop Shadow, Stroke, Glow…)',
            'Fill làm giảm dung lượng file .PSD còn Opacity thì không',
          ],
          answer: 2,
          explain: 'Khi bạn kéo Fill về 0%, phần pixels/màu nền của Layer biến mất hoàn toàn nhưng các hiệu ứng chữ nổi, viền sáng (Stroke, Outer Glow, Bevel, Drop Shadow) vẫn hiển thị 100% — cực kỳ hữu ích khi làm chữ kính trong suốt (Glassmorphism).',
        },
        {
          q: 'Tại sao phải chuyển Layer ảnh sang "Smart Object" trước khi thu nhỏ (Ctrl + T) hoặc áp bộ lọc Blur/Sharpen?',
          options: [
            'Để file nhẹ hơn 10 lần',
            'Để đóng gói dữ liệu gốc không phá hủy: thu nhỏ rồi phóng to lại không bị vỡ hạt, và mọi bộ lọc đều trở thành Smart Filters sửa lại thông số bất cứ lúc nào',
            'Vì Photoshop không cho phép Ctrl + T trên Layer thường',
            'Để tự động tách nền bức ảnh',
          ],
          answer: 1,
          explain: 'Layer Pixel thường khi thu nhỏ xuống 10% sẽ vứt bỏ 90% thông tin điểm ảnh; phóng to lại sẽ bị vỡ nát. Smart Object lưu giữ nguyên bản ảnh gốc bên trong và biến mọi Filter thành Smart Filter có mặt nạ riêng.',
        },
        {
          q: 'Tổ hợp phím tắt nào dùng để nhân đôi (Duplicate) nhanh Layer đang chọn mà không cần mở menu chuột phải?',
          options: ['Ctrl + D', 'Ctrl + J', 'Ctrl + E', 'Ctrl + Shift + I'],
          answer: 1,
          explain: 'Ctrl + J (Cmd + J trên macOS) nhân đôi Layer hiện tại (hoặc nhân đôi phần vùng chọn lên một Layer mới). Ctrl + D là bỏ vùng chọn, còn Ctrl + E là gộp Layer xuống dưới.',
        },
      ],
      tasks: [
        {
          id: 'ps-print-calc',
          title: 'Tính kích thước Pixel chuẩn cho file In ấn có tràn lề (Bleed)',
          level: 'Dễ',
          lessons: ['ps1'],
          file: 'print-canvas.js',
          brief: 'Khi nhận thiết kế Poster/Standee/Namecard in ấn, lỗi sơ đẳng nhất là nhập nhầm kích thước khiến ảnh in ra bị vỡ hạt hoặc mất chữ khi xén lề. Hãy viết hàm tính chính xác số Pixel cần khởi tạo từ kích thước vật lý (cm), mật độ điểm ảnh (PPI) và lề xén (bleed mm).',
          steps: [
            'Viết hàm calcPrintCanvas(widthCm, heightCm, ppi = 300, bleedMm = 3).',
            'Cộng thêm phần tràn lề bleedMm vào CẢ 2 PHÍA (trái + phải cho chiều ngang, trên + dưới cho chiều dọc). Lưu ý đổi mm sang cm (10 mm = 1 cm).',
            'Đổi tổng kích thước từ cm sang inch (1 inch = 2.54 cm), nhân với ppi và làm tròn bằng Math.round.',
            'Trả về object { widthPx, heightPx, totalMp } trong đó totalMp là tổng Megapixels làm tròn 2 chữ số thập phân: Number(((widthPx * heightPx) / 1e6).toFixed(2)).',
          ],
          starter: `function calcPrintCanvas(widthCm, heightCm, ppi = 300, bleedMm = 3) {
  // Viết công thức quy đổi kích thước in ấn sang Pixel chuẩn tại đây
  
}
`,
          tests: [
            ['calcPrintCanvas(21, 29.7, 300, 3)', { widthPx: 2551, heightPx: 3579, totalMp: 9.13 }],
            ['calcPrintCanvas(9, 5.5, 300, 2)', { widthPx: 1110, heightPx: 697, totalMp: 0.77 }],
            ['calcPrintCanvas(60, 160, 150, 0)', { widthPx: 3543, heightPx: 9449, totalMp: 33.48 }],
          ],
          hint: 'Chiều ngang tính cả tràn lề 2 bên (cm): totalW = widthCm + (bleedMm * 2) / 10. Quy ra pixel: widthPx = Math.round((totalW / 2.54) * ppi). Tương tự cho heightPx.',
          solution: `function calcPrintCanvas(widthCm, heightCm, ppi = 300, bleedMm = 3) {
  const bleedCm = (bleedMm * 2) / 10;
  const widthPx = Math.round(((widthCm + bleedCm) / 2.54) * ppi);
  const heightPx = Math.round(((heightCm + bleedCm) / 2.54) * ppi);
  const totalMp = Number(((widthPx * heightPx) / 1e6).toFixed(2));
  return { widthPx, heightPx, totalMp };
}`,
        },
        {
          id: 'ps-nondestructive-stack',
          title: 'Thiết kế kiến trúc Layer Stack chuẩn Non-Destructive',
          level: 'Dễ',
          lessons: ['ps2', 'ps3'],
          file: 'layer-architecture.md',
          brief: 'Một Designer chuyên nghiệp không bao giờ chỉnh trực tiếp vào ảnh Background hay gộp cứng Layer sớm. Hãy viết bản quy hoạch cấu trúc cây Layer cho một dự án thiết kế Key Visual thương mại.',
          steps: [
            'Khai báo nhân đôi hoặc khóa ảnh gốc và chuyển chủ thể thành Smart Object trước khi Transform / gắn Smart Filter.',
            'Sử dụng Adjustment Layers (như Curves, Hue/Saturation, Color Balance) thay vì chỉnh trực tiếp trong menu Image > Adjustments.',
            'Tổ chức cây thư mục rõ ràng bằng tối thiểu 3 nhóm Group (ví dụ: [TEXT / CTA], [SUBJECT], [BACKGROUND / FX]).',
            'Cam kết giữ nguyên file gốc có thể chỉnh sửa: tuyệt đối KHÔNG dùng thao tác phá hủy như Flatten Image hay Rasterize chữ/Smart Object khi chưa xuất bản.',
          ],
          starter: `# Quy hoạch cây Layer dự án Key Visual
<!-- Hoàn thiện kiến trúc Layer theo 4 yêu cầu Non-Destructive ở cột trái -->

1. Quản lý chủ thể:
- ...

2. Chỉnh màu & ánh sáng:
- ...

3. Tổ chức Group:
- ...

4. Nguyên tắc bảo toàn file PSD:
- ...
`,
          ps: [
            ['Chuyển chủ thể thành Smart Object (kèm Smart Filter / giữ chất lượng khi Transform)', '/smart\\s*object/i', 'Hãy chỉ rõ việc chuyển Layer chủ thể sang Smart Object trước khi co kéo hoặc áp Filter.'],
            ['Sử dụng Adjustment Layers (Curves / Levels / Hue / Color Balance) để chỉnh màu không phá hủy', '/(adjustment\\s*layer|lớp\\s*điều\\s*chỉnh)[\\s\\S]*(curves|levels|hue|color\\s*balance)|(curves|levels|hue|color\\s*balance)[\\s\\S]*(adjustment\\s*layer|lớp\\s*điều\\s*chỉnh)/i', 'Cần nêu rõ dùng Adjustment Layer kèm ví dụ cụ thể như Curves, Levels hoặc Color Balance.'],
            ['Phân chia cấu trúc thành các Group rõ ràng (Background, Subject, Text/CTA…)', '/group|nhóm/i', 'Hãy tổ chức các Layer vào các Group (nhóm thư mục) rõ ràng.'],
            ['Nêu rõ quy tắc cấm Flatten Image / Rasterize phá hủy dữ liệu gốc trên file .PSD', '/(không|cấm|tránh|never|no)[^.\\n]{0,50}(flatten|rasterize|gộp\\s*cứng)/i', 'Hãy ghi rõ nguyên tắc không Flatten Image hoặc Rasterize sớm trên file .PSD gốc.'],
          ],
          hint: 'Đảm bảo bản thiết kế nhắc đầy đủ 4 trụ cột: Smart Object, Adjustment Layer (ví dụ Curves / Color Balance), chia Group (Background / Subject / Text) và quy tắc không Flatten / Rasterize trên file gốc.',
          solution: `# Quy hoạch cây Layer dự án Key Visual (Non-Destructive)

1. Quản lý chủ thể:
- Nhân đôi ảnh gốc (Ctrl + J) và chuyển ngay thành Smart Object để phóng to/thu nhỏ không vỡ nét và gắn Smart Filters linh hoạt.

2. Chỉnh màu & ánh sáng:
- Toàn bộ ánh sáng và màu sắc thực hiện qua Adjustment Layers (Curves, Hue/Saturation, Color Balance), không dùng trực tiếp Image > Adjustments.

3. Tổ chức Group chuẩn Studio:
- Group [01_TEXT_CTA]: Tiêu đề, thông điệp phụ, nút hành động.
- Group [02_SUBJECT]: Chủ thể Smart Object + bóng đổ.
- Group [03_BACKGROUND_FX]: Phông nền, hạt sáng, hiệu ứng chiều sâu.

4. Nguyên tắc bảo toàn file PSD:
- Tuyệt đối không Flatten Image hay Rasterize chữ và Smart Object trên file .PSD làm việc gốc.`,
        },
      ],
    },

    psm2: {
      quiz: [
        {
          q: 'Trên một Layer Mask (mặt nạ lớp) trong Photoshop, quy tắc hiển thị của Màu Đen, Màu Trắng và Màu Xám hoạt động như thế nào?',
          options: [
            'Màu đen hiện nội dung, màu trắng ẩn nội dung',
            'Màu đen ẨN nội dung, màu trắng HIỆN nội dung, màu xám làm mờ bán trong suốt (50% Opacity)',
            'Màu đen xóa vĩnh viễn điểm ảnh không thể khôi phục',
            'Màu trắng đổi nền ảnh thành màu trắng',
          ],
          answer: 1,
          explain: 'Câu thần chú kinh điển của Photoshop là “Black conceals, White reveals” (Đen che giấu, Trắng phơi bày). Nhấn phím X để đảo nhanh cọ Đen/Trắng giúp bạn xóa đi hoặc lấy lại chi tiết bất kỳ lúc nào mà ảnh gốc vẫn nguyên vẹn 100%.',
        },
        {
          q: 'Khi đang vẽ đường Path cong bằng Pen Tool (P), bạn giữ phím nào và kéo vào điểm neo (Anchor Point) để bẻ gãy/điều chỉnh riêng 1 nhánh tay đòn khi gặp góc nhọn?',
          options: ['Phím Shift', 'Phím Spacebar', 'Phím Alt (Option trên macOS)', 'Phím Tab'],
          answer: 2,
          explain: 'Giữ phím Alt (Option) biến đầu bút thành Convert Point Tool (hình chữ V ngược), cho phép bẻ gãy hướng tay đòn tiếp theo để ôm sát các góc nhọn của sản phẩm. Giữ Ctrl dùng để di chuyển vị trí điểm neo.',
        },
        {
          q: 'Bạn muốn một lớp ảnh Texture hoặc lớp chỉnh sáng Curves CHỈ tác động lên duy nhất chủ thể nằm ngay bên dưới nó (không lem ra nền xung quanh). Thao tác nào nhanh và chuẩn nhất?',
          options: [
            'Tạo Clipping Mask bằng cách giữ Alt click vào ranh giới giữa 2 Layer (hoặc Ctrl + Alt + G)',
            'Dùng Eraser tẩy thủ công phần lem ra nền',
            'Gộp 2 Layer lại bằng Ctrl + E',
            'Giảm Opacity xuống 20%',
          ],
          answer: 0,
          explain: 'Clipping Mask (Ctrl + Alt + G hoặc giữ Alt click giữa 2 Layer) khóa phạm vi hiển thị của Layer trên theo đúng khung độ trong suốt của Layer gốc ngay dưới nó.',
        },
        {
          q: 'Khi tách tóc trên nền màu xanh lá cây bằng "Select and Mask", tùy chọn nào giúp khử sạch ánh xanh (Color Spill) còn bám trên viền tóc tơ và tự động xuất ra một Layer mới kèm Layer Mask?',
          options: [
            'Feather = 50px',
            'Shift Edge = +100%',
            'Bật tích "Decontaminate Colors" và chọn Output To: New Layer with Layer Mask',
            'Contrast = 100%',
          ],
          answer: 2,
          explain: 'Decontaminate Colors thay thế màu ám của phông nền cũ ở rìa sợi tóc bằng màu tóc lân cận; vì thao tác này đổi màu pixel rìa nên Photoshop tự động xuất ra New Layer with Layer Mask để giữ nguyên Layer gốc bên dưới.',
        },
      ],
      tasks: [
        {
          id: 'ps-masking-spec',
          title: 'Chuẩn hóa quy trình Tách chủ thể & Tách tóc không dùng Eraser',
          level: 'Vừa',
          lessons: ['ps5', 'ps6', 'ps7'],
          file: 'masking-sop.md',
          brief: 'Khi tách một người mẫu cầm chai nước hoa (vừa có cạnh chai sắc lẹm, vừa có tóc bay phức tạp) để ghép sang nền mới, hãy viết quy trình phối hợp đúng công cụ cho từng vùng và lồng ánh sáng bằng mặt nạ.',
          steps: [
            'Chỉ định dùng Pen Tool (Vector Path) cho phần cạnh cứng sắc nét của chai sản phẩm.',
            'Chỉ định dùng không gian Select and Mask (Refine Edge Brush + Decontaminate Colors) để xử lý phần tóc tơ.',
            'Sử dụng Layer Mask với quy tắc cọ Đen (ẩn) / Trắng (hiện) — ghi rõ cấm dùng công cụ tẩy Eraser Tool.',
            'Sử dụng Clipping Mask (Alt + Click hoặc Ctrl + Alt + G) để gắn các lớp chỉnh sáng/màu riêng cho chủ thể mà không ảnh hưởng nền.',
          ],
          starter: `# Quy trình chuẩn Tách nền Người mẫu & Sản phẩm
<!-- Điền quy trình kỹ thuật đáp ứng đủ 4 bước ở cột bên trái -->

1. Xử lý cạnh cứng sản phẩm:

2. Xử lý phần tóc tơ & khử ám màu nền:

3. Quản lý mặt nạ hiển thị:

4. Chỉnh sáng riêng cho chủ thể:
`,
          ps: [
            ['Dùng Pen Tool cho phần cạnh cứng sắc nét của sản phẩm', '/pen\\s*tool/i', 'Hãy chỉ định Pen Tool để cắt phần cạnh cứng của chai sản phẩm không bị răng cưa.'],
            ['Dùng Select and Mask kèm Refine Edge / Decontaminate Colors cho phần tóc tơ', '/select\\s*(and|&)\\s*mask[\\s\\S]*(refine|decontaminate)|(refine|decontaminate)[\\s\\S]*select\\s*(and|&)\\s*mask/i', 'Hãy nêu rõ dùng Select and Mask kết hợp Refine Edge hoặc Decontaminate Colors để tách tóc và khử ám viền.'],
            ['Áp dụng Layer Mask quy tắc Đen ẩn / Trắng hiện và cấm dùng Eraser Tool', '/layer\\s*mask[\\s\\S]*(đen|black)[\\s\\S]*(trắng|white)/i', 'Cần ghi rõ quy tắc Layer Mask (màu đen ẩn, màu trắng hiện).'],
            ['Gắn hiệu ứng/ánh sáng riêng cho chủ thể bằng Clipping Mask (Alt + Click / Ctrl+Alt+G)', '/clipping\\s*mask/i', 'Hãy bổ sung kỹ thuật Clipping Mask để lớp chỉnh màu chỉ tác động lên chủ thể.'],
            ['Nêu rõ không sử dụng Eraser Tool phá hủy điểm ảnh', '/(không|cấm|tránh|bỏ)[^.\\n]{0,45}eraser/i', 'Hãy ghi rõ quy tắc không dùng Eraser Tool khi tách nền.'],
          ],
          hint: 'Nhắc đủ 5 yếu tố: Pen Tool cho cạnh sản phẩm, Select and Mask + Refine Edge/Decontaminate Colors cho tóc, Layer Mask (cọ đen ẩn / trắng hiện), không dùng Eraser Tool, và Clipping Mask khi chỉnh sáng chủ thể.',
          solution: `# Quy trình chuẩn Tách nền Người mẫu & Sản phẩm

1. Xử lý cạnh cứng sản phẩm:
- Sử dụng Pen Tool vẽ đường Path chuẩn xác ôm sát thân chai nước hoa để cạnh sắc nét tuyệt đối.

2. Xử lý phần tóc tơ & khử ám màu nền:
- Đưa vùng chọn người mẫu vào Select and Mask, dùng Refine Edge Brush quét dọc rìa tóc tơ và bật Decontaminate Colors để khử sạch ám màu nền cũ.

3. Quản lý mặt nạ hiển thị:
- Xuất kết quả dưới dạng Layer Mask: dùng cọ màu đen để ẩn vùng thừa, màu trắng để khôi phục vùng thiếu; tuyệt đối không dùng Eraser Tool làm mất pixel gốc.

4. Chỉnh sáng riêng cho chủ thể:
- Tạo lớp Curves phía trên và nhấn Ctrl + Alt + G tạo Clipping Mask để ánh sáng chỉ ăn vào chủ thể, không lem ra phông nền.`,
        },
      ],
    },

    psm3: {
      quiz: [
        {
          q: 'Bạn có một bức ảnh hiệu ứng pháo hoa / tia lửa chụp trên NỀN ĐEN tuyền và muốn ghép đè lên ảnh ban đêm sao cho phần nền đen biến mất hoàn toàn, chỉ giữ lại tia sáng rực rỡ. Bạn chọn Blend Mode nào?',
          options: ['Multiply', 'Screen (hoặc Linear Dodge - Add)', 'Darken', 'Color'],
          answer: 1,
          explain: 'Nhóm Lighten (đặc biệt là Screen và Linear Dodge) có màu trung tính là Màu Đen: mọi điểm ảnh đen tuyền (0) trở nên trong suốt 100%, chỉ giữ lại và cộng hưởng phần ánh sáng!',
        },
        {
          q: 'Ngược lại, bạn có một ảnh chữ ký tay hoặc vết mực viết trên tờ GIẤY TRẮNG và muốn đặt chữ ký đó lên hợp đồng màu kem sao cho nền giấy trắng biến mất hoàn toàn. Bạn chọn Blend Mode nào?',
          options: ['Screen', 'Overlay', 'Multiply', 'Luminosity'],
          answer: 2,
          explain: 'Nhóm Darken (tiêu biểu là Multiply) có màu trung tính là Màu Trắng: mọi vùng trắng (255) trở nên trong suốt hoàn toàn, chỉ giữ lại nét mực tối.',
        },
        {
          q: 'Trên đồ thị Curves (hệ màu RGB), thao tác tạo đường cong hình chữ S nhẹ (kéo vùng Highlights nhích lên và vùng Shadows nhích xuống) mang lại hiệu ứng gì?',
          options: [
            'Làm bức ảnh mờ phẳng và giảm độ tương phản',
            'Tăng độ tương phản (Contrast) và chiều sâu khối cho bức ảnh (vùng sáng sáng hơn, vùng tối sâu hơn)',
            'Biến bức ảnh thành trắng đen',
            'Đảo ngược âm bản (Invert) bức ảnh',
          ],
          answer: 1,
          explain: 'Đường cong S-Curve kinh điển mở rộng khoảng cách sắc độ giữa vùng tối (Shadows) và vùng sáng (Highlights), giúp bức ảnh có chiều sâu 3D nổi khối thay vì bị đục phẳng.',
        },
        {
          q: 'Thanh trượt "Blend If" trong hộp thoại Layer Style (nhấn giữ phím Alt để tách đôi con trượt tam giác) dùng để làm gì?',
          options: [
            'Đổi kích thước của Layer',
            'Ẩn mượt mà các vùng quá sáng hoặc quá tối của Layer hiện tại (hoặc cho phép ánh sáng/chi tiết của Layer bên dưới xuyên qua) mà không cần vẽ Mask thủ công',
            'Tự động dịch chữ sang tiếng Anh',
            'Xuất file sang định dạng GIF',
          ],
          answer: 1,
          explain: 'Blend If (This Layer / Underlying Layer) là vũ khí bí mật để hòa trộn mây trời, chữ in lên tường gạch sần sùi hay bảo vệ vùng cháy sáng: giữ Alt tách đôi đầu tam giác giúp dải chuyển cực kỳ êm và tự nhiên.',
        },
      ],
      tasks: [
        {
          id: 'ps-color-recipe',
          title: 'Xây dựng công thức Hòa trộn Ánh sáng & Blend màu Điện ảnh',
          level: 'Vừa',
          lessons: ['ps8', 'ps9', 'ps10'],
          file: 'color-grading-recipe.md',
          brief: 'Bạn cần hoàn thiện hậu kỳ cho một Poster phim gồm: tạo độ tương phản chiều sâu, ghép lớp khói nền đen, ghép lớp chữ ký/texture nền trắng và chỉnh màu tổng thể bằng Camera Raw không phá hủy.',
          steps: [
            'Dùng Curves Adjustment Layer kéo đường cong S-Curve để tăng chiều sâu tương phản.',
            'Đặt chế độ hòa trộn Screen (hoặc Linear Dodge) cho lớp khói/tia sáng có nền đen.',
            'Đặt chế độ hòa trộn Multiply cho lớp chữ ký/texture giấy có nền trắng.',
            'Gộp bản sao hiển thị (Stamp Visible hoặc chuyển Smart Object) để mở Camera Raw Filter cân chỉnh Color Grading mà vẫn sửa lại được thông số.',
          ],
          starter: `# Công thức Hậu kỳ Ánh sáng & Màu sắc Poster
<!-- Hoàn thiện công thức chuẩn cho 4 bước hậu kỳ -->

1. Kiểm soát tương phản:

2. Ghép lớp khói / hạt sáng nền đen:

3. Ghép lớp chữ ký mực trên nền giấy trắng:

4. Phối màu tổng thể (Color Grading):
`,
          ps: [
            ['Dùng Curves kéo S-Curve để kiểm soát tương phản sáng tối', '/curves[\\s\\S]*(s-curve|chữ\\s*s|tương\\s*phản|contrast)/i', 'Hãy nêu rõ sử dụng Curves với đường cong S-Curve để tăng tương phản.'],
            ['Áp chế độ hòa trộn Screen (hoặc Linear Dodge) để khử nền đen của khói/hạt sáng', '/(screen|linear\\s*dodge)[\\s\\S]*(đen|khói|sáng)|(đen|khói|sáng)[\\s\\S]*(screen|linear\\s*dodge)/i', 'Lớp khói/ánh sáng nền đen cần dùng Blend Mode là Screen hoặc Linear Dodge.'],
            ['Áp chế độ hòa trộn Multiply để khử nền trắng của chữ ký/texture', '/multiply[\\s\\S]*(trắng|chữ\\s*ký|mực|texture)|(trắng|chữ\\s*ký|mực|texture)[\\s\\S]*multiply/i', 'Lớp chữ ký trên nền giấy trắng cần dùng Blend Mode là Multiply.'],
            ['Chạy Camera Raw Filter trên Smart Object để Color Grading không phá hủy', '/camera\\s*raw[\\s\\S]*smart\\s*object|smart\\s*object[\\s\\S]*camera\\s*raw/i', 'Hãy chỉ rõ chạy Camera Raw Filter trên một Smart Object để chỉnh sửa lại được bất cứ lúc nào.'],
          ],
          hint: 'Điền đúng 4 mảnh ghép: Curves (S-Curve tăng tương phản), Screen cho lớp khói nền đen, Multiply cho lớp chữ ký nền trắng, và Camera Raw Filter áp trên Smart Object.',
          solution: `# Công thức Hậu kỳ Ánh sáng & Màu sắc Poster

1. Kiểm soát tương phản:
- Tạo lớp Curves Adjustment Layer và kéo nhẹ đường S-Curve để làm sâu vùng Shadows và tôn vùng Highlights.

2. Ghép lớp khói / hạt sáng nền đen:
- Đổi Blend Mode của layer khói nền đen sang Screen để ẩn hoàn toàn màu đen và giữ lại làn khói sáng mềm mại.

3. Ghép lớp chữ ký mực trên nền giấy trắng:
- Đổi Blend Mode của layer chữ ký nền giấy trắng sang Multiply để phần giấy trắng trong suốt hoàn toàn, chỉ giữ lại nét mực.

4. Phối màu tổng thể (Color Grading):
- Đóng gói tổ hợp thành Smart Object rồi chạy Camera Raw Filter để chỉnh Color Grading (Teal & Orange) dưới dạng Smart Filter không phá hủy.`,
        },
      ],
    },

    psm4: {
      quiz: [
        {
          q: 'Trong kỹ thuật tách tần số "Frequency Separation" để làm mịn da cao cấp, hai Layer được tách ra nắm giữ những thông tin gì?',
          options: [
            'Một Layer chứa bên trái bức ảnh, một Layer chứa bên phải bức ảnh',
            'Layer Tần số thấp (Low Frequency) chứa Màu sắc & Chuyển sáng tối; Layer Tần số cao (High Frequency - chế độ Linear Light) chứa Chi tiết bề mặt như lỗ chân lông, sợi tóc',
            'Một Layer chứa kênh RGB, một Layer chứa kênh CMYK',
            'Một Layer chứa chữ, một Layer chứa hình nền',
          ],
          answer: 1,
          explain: 'Nhờ tách riêng Màu/Khối (Low) và Hạt chi tiết (High - đặt Blend Mode là Linear Light), bạn có thể làm đều các vùng da loang màu ở lớp Low mà lớp lỗ chân lông thật ở lớp High vẫn sắc nét tự nhiên, không hề bị bệt nhựa!',
        },
        {
          q: 'Khi dùng Spot Healing Brush hoặc Clone Stamp để chấm mụn trên một Layer rỗng mới (Blank Layer) đặt phía trên ảnh gốc, bạn BẮT BUỘC phải bật tùy chọn nào trên thanh Options?',
          options: [
            'Aligned = Off',
            'Sample: Current & Below (hoặc Sample All Layers)',
            'Mode: Dissolve',
            'Hardness = 100%',
          ],
          answer: 1,
          explain: 'Nếu để mặc định "Current Layer", công cụ chỉ lấy mẫu trên chính Layer rỗng đang chọn nên quét không ra gì. Chọn "Current & Below" cho phép lấy mẫu từ ảnh bên dưới nhưng nét sửa lại nằm riêng trên Layer mới.',
        },
        {
          q: 'Kỹ thuật "Dodge & Burn" chuyên nghiệp bằng 2 lớp Curves (một lớp kéo sáng đặt tên Dodge, một lớp kéo tối đặt tên Burn, đảo mặt nạ Ctrl + I thành màu đen) sử dụng thông số cọ Brush màu trắng như thế nào để chuyển sáng mịn không bị bệt?',
          options: [
            'Opacity 100%, Flow 100%, cọ viền cứng Hardness 100%',
            'Cọ mềm (Hardness 0%) với Flow rất thấp (khoảng 1% – 4%) vuốt từ từ nhiều lượt để đắp sáng/tối êm ái',
            'Dùng Pencil Tool 1px vẽ nét đứt',
            'Đổ thẳng Paint Bucket màu trắng lên toàn bộ mặt nạ',
          ],
          answer: 1,
          explain: 'Flow cực thấp (1%–4%) với đầu cọ mềm 0% Hardness giúp mực trắng tích lũy từng chút một qua mỗi nét bút giống như đánh phấn trang điểm thật, không bao giờ để lại vết loang.',
        },
        {
          q: 'Lệnh biến dạng khuôn mặt, bóp thon hàm hoặc chỉnh dáng tinh tế trong Photoshop nằm ở bộ lọc nào (nên áp dụng trên Smart Object)?',
          options: ['Filter > Liquify (Ctrl + Shift + X)', 'Filter > Noise > Add Noise', 'Filter > Pixelate > Mosaic', 'Image > Trap'],
          answer: 0,
          explain: 'Filter > Liquify (có hỗ trợ Face-Aware Liquify nhận diện mắt, mũi, miệng, cằm) khi chạy trên Smart Object sẽ trở thành Smart Filter cho phép tinh chỉnh lại tỷ lệ bất cứ lúc nào.',
        },
      ],
      tasks: [
        {
          id: 'ps-retouch-pipeline',
          title: 'Thiết kế Tháp Layer Retouch Chân dung Thương mại 3 Tầng',
          level: 'Khó',
          lessons: ['ps11', 'ps12', 'ps13'],
          file: 'retouch-stack.md',
          brief: 'Ảnh bìa tạp chí đòi hỏi làn da sạch tì vết, chuyển khối mượt nhưng phóng to 200% vẫn thấy rõ hạt da thật. Hãy thiết lập đúng thứ tự 3 tầng Layer Retouch từ dưới lên trên.',
          steps: [
            'Tầng 1 (Dọn mụn & rác): Tạo Blank Layer rỗng, dùng Spot Healing / Clone Stamp với chế độ Sample: Current & Below (hoặc All Layers).',
            'Tầng 2 (Tách tần số Frequency Separation): Tách lớp Low Frequency (Gaussian Blur giữ màu/khối) và lớp High Frequency (Apply Image + chế độ hòa trộn Linear Light giữ hạt lỗ chân lông).',
            'Tầng 3 (Điêu khắc khối Dodge & Burn): Tạo cặp lớp Curves Dodge (Sáng) và Burn (Tối) có mặt nạ đen, dùng cọ mềm trắng với Flow thấp (1%–4%).',
            'Cam kết không dùng bộ lọc làm mờ bệt phẳng mất chi tiết lỗ chân lông tự nhiên.',
          ],
          starter: `# Tháp Layer Retouch Chân dung Chuẩn Studio
<!-- Viết cấu trúc từ Tầng 1 đến Tầng 3 theo đúng chuẩn kỹ thuật -->

## Tầng 1 — Dọn khuyết điểm thô (Blemish Removal)

## Tầng 2 — Làm đều màu & giữ hạt da (Frequency Separation)

## Tầng 3 — Cân bằng vi tương phản & tạo khối (Dodge & Burn)
`,
          ps: [
            ['Tầng 1: Chấm mụn trên Blank Layer với chế độ Sample Current & Below / All Layers', '/(current\\s*(&|and)\\s*below|all\\s*layers)[\\s\\S]*(healing|clone)|(healing|clone)[\\s\\S]*(current\\s*(&|and)\\s*below|all\\s*layers)/i', 'Tầng 1 cần dùng Spot Healing / Clone Stamp trên layer mới với chế độ Sample: Current & Below (hoặc All Layers).'],
            ['Tầng 2: Tách Frequency Separation gồm Low Frequency và High Frequency ở chế độ Linear Light', '/frequency\\s*separation[\\s\\S]*linear\\s*light|low\\s*frequency[\\s\\S]*high\\s*frequency[\\s\\S]*linear\\s*light/i', 'Tầng 2 cần nêu rõ Frequency Separation với lớp High Frequency đặt Blend Mode là Linear Light.'],
            ['Tầng 3: Dodge & Burn bằng cặp Curves mặt nạ đen với cọ Flow thấp (1–4%)', '/dodge\\s*(&|and)\\s*burn[\\s\\S]*flow[\\s\\S]*[1-5]\\s*%/i', 'Tầng 3 cần chỉ rõ kỹ thuật Dodge & Burn dùng cọ mềm với Flow thấp (1%–4%).'],
          ],
          hint: 'Đảm bảo có đủ 3 từ khóa kỹ thuật cốt lõi: (1) Spot Healing / Clone Stamp với Current & Below, (2) Frequency Separation với Low/High Frequency + Linear Light, (3) Dodge & Burn với cọ Flow 1%–4%.',
          solution: `# Tháp Layer Retouch Chân dung Chuẩn Studio

## Tầng 1 — Dọn khuyết điểm thô (Blemish Removal)
- Tạo một Blank Layer rỗng ngay trên ảnh gốc, chọn Spot Healing Brush và Clone Stamp với thiết lập Sample: Current & Below để nhặt sạch mụn và sợi tóc vương mà không chạm vào ảnh gốc.

## Tầng 2 — Làm đều màu & giữ hạt da (Frequency Separation)
- Dựng nhóm Frequency Separation gồm lớp Low Frequency (chứa màu sắc & chuyển sáng) và lớp High Frequency đặt chế độ hòa trộn Linear Light (giữ nguyên cấu trúc lỗ chân lông tự nhiên).

## Tầng 3 — Cân bằng vi tương phản & tạo khối (Dodge & Burn)
- Tạo cặp lớp Curves Dodge & Burn với mặt nạ đen (Ctrl + I), dùng Brush trắng mềm (Hardness 0%) với Flow 2% để làm đều vùng da loang sáng và tôn sống mũi, gò má.`,
        },
        {
          id: 'ps-retouch-project',
          title: 'Thực hành trên Photoshop: Retouch hoàn chỉnh 1 ảnh chân dung',
          level: 'Vừa',
          lessons: ['ps11', 'ps12', 'ps13'],
          file: 'retouch-log.md',
          brief: 'Tải 1 bức ảnh chân dung độ phân giải cao từ Unsplash (link ở phần Tài nguyên) và mở phần mềm Adobe Photoshop trên máy của bạn để thực hành trọn vẹn quy trình Retouch 3 tầng.',
          steps: [
            'Mở ảnh chân dung trong Photoshop, nhân đôi ảnh gốc và tạo Layer rỗng nhặt sạch mụn/tóc thừa (Sample: Current & Below).',
            'Thực hiện Frequency Separation làm mịn vùng chuyển màu da trên lớp Low Frequency mà vẫn giữ rõ lỗ chân lông trên lớp High Frequency.',
            'Tạo nhóm Dodge & Burn tôn khối sáng sống mũi, trán, cằm và làm sáng nhẹ tròng mắt.',
            'Bấm giữ phím Alt click vào biểu tượng con mắt của Layer Background để so sánh Before / After ở mức phóng đại 100%, rồi lưu file .PSD.',
          ],
          starter: `# Nhật ký thực hành Retouch chân dung trên máy
- Nguồn ảnh sử dụng: 
- Thông số Radius Gaussian Blur đã chọn cho lớp Low Frequency (px): 
- Ghi chú kinh nghiệm rút ra khi đi cọ Dodge & Burn: 
`,
          hint: 'Với ảnh chân dung từ 12–24MP, thông số Gaussian Blur cho lớp Low Frequency thường nằm trong khoảng 5px – 9px (đủ làm mờ hạt lỗ chân lông nhưng vẫn nhận ra đường nét khuôn mặt).',
          solution: `# Nhật ký thực hành Retouch chân dung trên máy
- Nguồn ảnh sử dụng: Studio Portrait 4000x6000px (Unsplash)
- Thông số Radius Gaussian Blur cho lớp Low Frequency: 7.5 px
- Apply Image cho High Frequency: Subtract, Scale 2, Offset 128, Blend Mode Linear Light.
- Dodge & Burn: 2 lớp Curves mặt nạ đen, cọ trắng Flow 2%, giữ trọn kết cấu da thật 100%.`,
        },
      ],
    },

    psm5: {
      quiz: [
        {
          q: 'Trong thiết kế Banner quảng cáo truyền thông, nguyên tắc phân cấp Typography 3 tầng (Visual Hierarchy) giúp người xem nắm bắt thông điệp trong 3 giây đầu tiên được sắp xếp như thế nào?',
          options: [
            'Tất cả các dòng chữ để cùng một cỡ chữ và độ đậm như nhau cho đều',
            'Tầng 1: Tiêu đề chính / Offer nổi bật nhất (Bold, lớn nhất, tương phản cao) → Tầng 2: Lợi ích phụ / Thời gian (vừa phải) → Tầng 3: Nút CTA rõ ràng & thông tin pháp lý nhỏ gọn',
            'Dùng 7 phông chữ thư pháp khác nhau trên cùng một Banner',
            'Kéo giãn chiều ngang chữ bằng Ctrl + T không giữ tỉ lệ để lấp kín chỗ trống',
          ],
          answer: 1,
          explain: 'Phân cấp thị giác (Cỡ chữ, Độ đậm Font Weight, Tương phản màu & Khoảng trắng) dẫn mắt người xem đi đúng thứ tự: Tiêu đề chính → Giá trị cốt lõi → Nút hành động (CTA). Tuyệt đối tránh bóp méo tỷ lệ gốc của phông chữ!',
        },
        {
          q: 'Trong kỹ thuật ghép ảnh (Compositing), để kiểm tra nhanh xem ĐỘ SÁNG TỐI (Luminosity) và TƯƠNG PHẢN của chủ thể vừa ghép đã ăn nhập với phông nền mới hay chưa mà không bị màu sắc đánh lừa mắt, bạn đặt một lớp kiểm tra (Check Layer) gì lên trên cùng?',
          options: [
            'Một lớp Solid Color màu trắng chế độ Color (hoặc lớp Black & White Adjustment Layer) ở trên cùng để quan sát bức ảnh ở dạng Trắng Đen thuần sắc độ',
            'Một lớp Invert (Ctrl + I)',
            'Một lớp Posterize = 2',
            'Một lớp Threshold',
          ],
          answer: 0,
          explain: 'Đặt một lớp Solid Color xám/trắng ở chế độ hòa trộn "Color" (hoặc Black & White) lên trên cùng giúp loại bỏ màu sắc, lộ rõ ngay chủ thể đang bị quá sáng, quá tối hay thiếu tương phản vùng đen (Black Point) so với nền.',
        },
        {
          q: 'Vì sao bóng đổ của vật thể đặt trên mặt bàn khi mới vẽ thường nhìn bị “giả” và lơ lửng trên không trung?',
          options: [
            'Vì chưa dùng màu xanh dương cho bóng đổ',
            'Vì thiếu lớp "Contact Shadow" (bóng tiếp xúc đậm và sắc nét ngay khe chạm mặt sàn), mà chỉ vẽ một vệt bóng mờ nhòe đồng đều',
            'Vì chưa gộp Flatten Image',
            'Vì mặt bàn quá phẳng',
          ],
          answer: 1,
          explain: 'Bóng đổ vật lý ngoài đời luôn gồm ít nhất 2 lớp: (1) Contact Shadow cực đậm và sắc ngay điểm vật chạm sàn (nơi ánh sáng không lọt vào được) và (2) Cast Shadow tỏa dài ra xa với độ mờ (Blur) tăng dần và độ đậm giảm dần theo khoảng cách.',
        },
        {
          q: 'Trong bảng Character của Photoshop, thông số "Tracking" khác với "Kerning" như thế nào?',
          options: [
            'Tracking chỉnh khoảng cách dòng, Kerning chỉnh cỡ chữ',
            'Kerning tinh chỉnh khoảng cách giữa MỘT CẶP ký tự đứng cạnh nhau (ví dụ A và V), còn Tracking giãn/thu đồng đều khoảng cách chữ cho TOÀN BỘ cụm từ hoặc đoạn văn bản đang bôi đen',
            'Hai thông số này giống hệt nhau',
            'Kerning chỉ dùng cho số, Tracking chỉ dùng cho chữ cái',
          ],
          answer: 1,
          explain: 'Đặt con trỏ giữa 2 chữ cái bất cân đối (như T và o, A và V) rồi nhấn Alt + Mũi tên Trái/Phải là chỉnh Kerning; bôi đen cả dòng tiêu đề in hoa rồi tăng nhẹ Tracking (+40 đến +120) giúp chữ sang trọng và thoáng mắt hơn.',
        },
      ],
      tasks: [
        {
          id: 'ps-compositing-match',
          title: 'Quy trình 4 bước Cắt ghép & Đồng bộ Ánh sáng – Màu – Bóng đổ',
          level: 'Vừa',
          lessons: ['ps15', 'ps16'],
          file: 'compositing-checklist.md',
          brief: 'Để ghép một chai mỹ phẩm chụp trong Studio vào bối cảnh tảng đá giữa rừng sương mù mà nhìn chân thực như chụp trực tiếp tại hiện trường, hãy hoàn thiện checklist kỹ thuật 4 bước.',
          steps: [
            'Bước 1 — Phối cảnh & Hướng sáng: Căn khớp đường chân trời (Horizon Line / Perspective) và hướng nguồn sáng chính giữa chủ thể và nền.',
            'Bước 2 — Đồng bộ Sắc độ (Luminosity): Tạo Check Layer Trắng Đen (Black & White hoặc Solid Color chế độ Color) rồi dùng Curves (gắn Clipping Mask) khớp điểm Đen (Shadows) và điểm Trắng (Highlights).',
            'Bước 3 — Khớp Màu môi trường & Ánh sáng ven (Color Match & Rim Light): Dùng Curves RGB / Color Balance khớp nhiệt độ màu và vẽ nhẹ Rim Light ôm theo viền chủ thể.',
            'Bước 4 — Bóng đổ vật lý 2 lớp: Vẽ riêng lớp Contact Shadow (đậm, sắc ở khe chạm) và Cast Shadow (mờ dần khi ra xa ở chế độ Multiply).',
          ],
          starter: `# Quy trình 4 bước Ghép sản phẩm vào Bối cảnh thực
<!-- Viết chi tiết kỹ thuật cho từng bước -->

1. Phối cảnh & Hướng sáng:

2. Đồng bộ độ sáng tối (Luminosity):

3. Khớp màu môi trường & Rim Light:

4. Hệ thống bóng đổ 2 lớp:
`,
          ps: [
            ['Khớp đường chân trời / phối cảnh (Horizon / Perspective) và hướng nguồn sáng', '/(chân\\s*trời|horizon|phối\\s*cảnh|perspective)/i', 'Bước 1 cần kiểm tra và khớp đường chân trời (Horizon) / phối cảnh (Perspective).'],
            ['Dùng Check Layer Trắng Đen + Curves Clipping Mask để khớp sắc độ sáng tối (Luminosity)', '/(black\\s*(&|and)\\s*white|trắng\\s*đen|luminosity)[\\s\\S]*curves|curves[\\s\\S]*(black\\s*(&|and)\\s*white|trắng\\s*đen|luminosity)/i', 'Bước 2 cần dùng lớp kiểm tra Trắng Đen (Black & White / Luminosity) kết hợp Curves để khớp độ sáng tối.'],
            ['Khớp ám màu môi trường và bổ sung ánh sáng ven (Rim Light)', '/rim\\s*light|ánh\\s*sáng\\s*ven/i', 'Bước 3 cần bổ sung kỹ thuật tạo ánh sáng ven (Rim Light) để chủ thể hòa quyện với ánh sáng hậu cảnh.'],
            ['Vẽ bóng đổ 2 lớp gồm Contact Shadow và Cast Shadow (Multiply)', '/contact\\s*shadow[\\s\\S]*cast\\s*shadow|bóng\\s*tiếp\\s*xúc[\\s\\S]*bóng\\s*đổ/i', 'Bước 4 cần tách rõ 2 lớp bóng: Contact Shadow (bóng tiếp xúc) và Cast Shadow (bóng đổ xa).'],
          ],
          hint: 'Nhắc đầy đủ các mắt xích cốt lõi: đường chân trời / phối cảnh (Horizon / Perspective), lớp kiểm tra Black & White + Curves khớp Luminosity, ánh sáng ven Rim Light, và bóng đổ 2 lớp Contact Shadow + Cast Shadow.',
          solution: `# Quy trình 4 bước Ghép sản phẩm vào Bối cảnh thực

1. Phối cảnh & Hướng sáng:
- Căn chỉnh góc đặt chai sản phẩm khớp với đường chân trời (Horizon Line / Perspective) của tảng đá và xác định đúng hướng nguồn sáng chính từ phía sau.

2. Đồng bộ độ sáng tối (Luminosity):
- Bật lớp kiểm tra Black & White ở trên cùng, sau đó dùng Curves gắn Clipping Mask vào sản phẩm để nâng điểm đen (Black Point) khớp với độ mù sương của rừng.

3. Khớp màu môi trường & Rim Light:
- Dùng Curves từng kênh R/G/B khớp tông xanh lạnh của môi trường và vẽ thêm lớp Rim Light (ánh sáng ven) ôm nhẹ dọc hai cạnh chai nơi ngược sáng.

4. Hệ thống bóng đổ 2 lớp:
- Vẽ lớp Contact Shadow đậm, sắc nét ngay khe đáy chai chạm mặt đá và lớp Cast Shadow tỏa dài chế độ Multiply với độ nhòe Gaussian Blur tăng dần.`,
        },
        {
          id: 'ps-banner-project',
          title: 'Thực hành trên Photoshop: Thiết kế Banner Quảng cáo 1200×1200px',
          level: 'Vừa',
          lessons: ['ps14', 'ps15'],
          file: 'banner-project.md',
          brief: 'Áp dụng bài học của Thùy Uyên & Design AZ để tự tay thiết kế một Banner Social Media thương mại kích thước vuông 1200×1200px (72 PPI, sRGB) cho sản phẩm bất kỳ bạn yêu thích.',
          steps: [
            'Khởi tạo file 1200×1200px, hệ màu RGB (sRGB), thiết lập lưới căn lề an toàn (Guides cách mép 60px).',
            'Tách nền sản phẩm sạch sẽ, chuyển thành Smart Object, đặt trên bục/nền có chiều sâu kèm Contact Shadow + Rim Light.',
            'Thiết kế cụm Typography phân cấp 3 tầng rõ ràng (Tiêu đề lớn đậm, Dòng mô tả gọn, Nút CTA nổi bật) không bóp méo tỷ lệ phông chữ.',
            'Lưu file gốc .PSD chia Group gọn gàng và xuất thêm 1 bản .JPG/.PNG bằng Export As (Convert to sRGB).',
          ],
          starter: `# Ghi chú dự án Banner 1200x1200px
- Sản phẩm lựa chọn: 
- Cặp Font chữ sử dụng (Tiêu đề + Nội dung): 
- Bảng màu chủ đạo (Mã HEX): 
- Đường dẫn lưu file trên máy: 
`,
          hint: 'Giữ khoảng trống an toàn (Safe Margin) ít nhất 5%–8% quanh 4 mép banner để bố cục thoáng đãng và không bị lẹm chữ trên giao diện điện thoại.',
          solution: `# Ghi chú dự án Banner 1200x1200px
- Sản phẩm lựa chọn: Tai nghe chống ồn không dây
- Cặp Font chữ: Plus Jakarta Sans ExtraBold (Tiêu đề) + Be Vietnam Pro Medium (Mô tả & CTA)
- Bảng màu chủ đạo: Nền Midnight #0F172A · Nhấn Cyan #38BDF8 · Chữ #F8FAFC
- Đã lưu bản gốc banner-headphone.psd (3 Group) và xuất banner-headphone-web.jpg (sRGB).`,
        },
      ],
    },

    psm6: {
      quiz: [
        {
          q: 'Tại sao ảnh thiết kế trong Photoshop nhìn màu rất tươi nhưng khi xuất ra đăng lên trình duyệt Web hoặc điện thoại thì màu lại bị xỉn nhạt đi trông thấy?',
          options: [
            'Do màn hình máy tính bị hỏng',
            'Do file đang ở không gian màu rộng (Adobe RGB hoặc ProPhoto RGB / CMYK) nhưng khi xuất chưa bật tùy chọn "Convert to sRGB" và "Embed Color Profile"',
            'Do lưu file ở định dạng PNG thay vì BMP',
            'Do chưa Flatten Image trước khi xuất',
          ],
          answer: 1,
          explain: 'Trình duyệt web và ứng dụng mạng xã hội mặc định diễn giải ảnh theo chuẩn sRGB. Nếu ảnh đang ở Adobe RGB/CMYK mà không Convert to sRGB khi Export As / Save for Web, màu sắc hiển thị trên điện thoại sẽ bị sai lệch và xỉn màu.',
        },
        {
          q: 'Khi dùng tính năng "Generative Fill" (AI tạo sinh của Photoshop) để mở rộng khung cảnh hoặc thêm vật thể mới, kết quả sinh ra được Photoshop lưu trữ dưới dạng gì?',
          options: [
            'Ghi đè chết thẳng vào Layer Background gốc, không thể sửa lại',
            'Một "Generative Layer" riêng biệt có sẵn Layer Mask và lưu giữ 3 phương án (Variations) trong bảng Properties để chuyển đổi hoặc tạo lại bất cứ lúc nào',
            'Một file Word bên ngoài',
            'Một kênh Alpha Channel trắng đen',
          ],
          answer: 1,
          explain: 'Generative Fill tuân thủ triệt để triết lý Non-Destructive: tạo ra một Generative Layer độc lập kèm Mask, cho phép bạn đổi giữa các Variations mà không làm ảnh hưởng 1 pixel nào của ảnh gốc.',
        },
        {
          q: 'Để tự động hóa việc mở 500 bức ảnh sự kiện trong một thư mục, áp cùng một công thức chỉnh màu, thu nhỏ chiều ngang về 1920px và lưu sang thư mục mới ở định dạng JPEG chất lượng cao mà không cần ngồi làm từng tấm, bạn kết hợp bộ công cụ nào?',
          options: [
            'Ghi lại một Action rồi chạy File > Scripts > Image Processor (hoặc File > Automate > Batch)',
            'Ngồi mở từng tấm rồi nhấn Ctrl + S 500 lần',
            'Dùng Pen Tool vẽ quanh 500 file trong Windows Explorer',
            'Dùng Liquify',
          ],
          answer: 0,
          explain: 'Image Processor (File > Scripts > Image Processor) kết hợp với Action đã ghi sẵn cho phép chọn thư mục nguồn, thư mục đích, tự động Resize Fit Image, Convert to sRGB và chạy Action hàng loạt cực kỳ an toàn (không bao giờ ghi đè file gốc).',
        },
        {
          q: 'Trong lập trình tự động hóa Photoshop bằng ngôn ngữ ExtendScript (.jsx), đối tượng toàn cục nào đại diện cho ứng dụng Photoshop và tài liệu đang mở hiện hành?',
          options: [
            'window.document',
            'app và app.activeDocument',
            'process.MainPSD',
            'System.Photoshop.Canvas',
          ],
          answer: 1,
          explain: 'Trong Adobe ExtendScript (JSX), `app` đại diện cho Photoshop Application, `app.documents` là danh sách các file đang mở, và `app.activeDocument` trỏ tới file đang thao tác hiện tại.',
        },
      ],
      tasks: [
        {
          id: 'ps-jsx-watermark',
          title: 'Viết kịch bản Photoshop ExtendScript (.jsx) Xuất ảnh Web an toàn',
          level: 'Khó',
          lessons: ['ps17', 'ps18'],
          file: 'export-web.jsx',
          brief: 'Photoshop tích hợp sẵn trình thông dịch JavaScript (ExtendScript .jsx) tại menu File > Scripts > Browse. Hãy hoàn thiện kịch bản .jsx tự động thu nhỏ bản sao của tài liệu đang mở về chuẩn Web (tối đa 1600px, hệ màu sRGB) và xuất JPEG mà KHÔNG làm hỏng file .PSD gốc!',
          steps: [
            'Kiểm tra an toàn `app.documents.length > 0` trước khi truy cập `app.activeDocument`.',
            'Nhân đôi tài liệu sang bản tạm bằng `.duplicate()` để mọi thao tác resize/convert không làm hỏng file .PSD gốc đang mở.',
            'Chuyển hệ màu sang sRGB (`convertProfile` hoặc `ChangeMode.RGB`) và gọi `.resizeImage(...)` để thu chiều ngang về chuẩn Web.',
            'Xuất file bằng `exportDocument(..., ExportType.SAVEFORWEB, ...)` và đóng bản sao tạm bằng `.close(SaveOptions.DONOTSAVECHANGES)`.',
          ],
          starter: `// Kịch bản tự động xuất ảnh Web chuẩn sRGB cho Adobe Photoshop (.jsx)
// Chạy tại: File > Scripts > Browse...

function exportSafeWebCopy() {
  // 1. Kiểm tra có tài liệu nào đang mở hay không
  
  // 2. Tạo bản sao tạm (.duplicate()) từ app.activeDocument
  
  // 3. Resize & chuyển hệ màu chuẩn sRGB trên bản sao
  
  // 4. Xuất SaveForWeb JPEG & đóng bản tạm không lưu đè
}

exportSafeWebCopy();
`,
          ps: [
            ['Kiểm tra an toàn app.documents.length trước khi lấy app.activeDocument', '/app\\.documents\\.length[\\s\\S]*app\\.activeDocument/i', 'Hãy kiểm tra `if (app.documents.length === 0) return;` trước khi gọi `app.activeDocument`.'],
            ['Tạo bản sao tạm bằng .duplicate() để bảo vệ file .PSD gốc', '/\\.duplicate\\s*\\(/', 'Bắt buộc gọi `.duplicate()` để thao tác resize không phá hỏng cây Layer của file .PSD gốc.'],
            ['Thu phóng kích thước bằng .resizeImage(...) và chuẩn hóa hệ màu RGB / sRGB', '/\\.resizeImage\\s*\\([\\s\\S]*(sRGB|ChangeMode\\.RGB)|(sRGB|ChangeMode\\.RGB)[\\s\\S]*\\.resizeImage\\s*\\(/i', 'Cần chuẩn hóa hệ màu (`ChangeMode.RGB` / `sRGB`) và gọi `.resizeImage(...)` trên bản sao.'],
            ['Xuất file qua ExportType.SAVEFORWEB và đóng bản tạm với SaveOptions.DONOTSAVECHANGES', '/ExportType\\.SAVEFORWEB[\\s\\S]*SaveOptions\\.DONOTSAVECHANGES/i', 'Hãy xuất bằng `ExportType.SAVEFORWEB` rồi đóng bản sao tạm bằng `.close(SaveOptions.DONOTSAVECHANGES)`.'],
          ],
          hint: 'Dùng `var src = app.activeDocument; var copy = src.duplicate();`, đổi mode `copy.changeMode(ChangeMode.RGB); copy.convertProfile("sRGB IEC61966-2.1", Intent.RELATIVECOLORIMETRIC);`, gọi `copy.resizeImage(UnitValue(1600, "px"), null, 72, ResampleMethod.BICUBICSHARPER);`, xuất `copy.exportDocument(outFile, ExportType.SAVEFORWEB, opts)` rồi `copy.close(SaveOptions.DONOTSAVECHANGES);`.',
          solution: `// Kịch bản tự động xuất ảnh Web chuẩn sRGB cho Adobe Photoshop (.jsx)
function exportSafeWebCopy() {
  if (app.documents.length === 0) {
    alert("Vui lòng mở một file thiết kế trước khi chạy Script!");
    return;
  }

  var srcDoc = app.activeDocument;
  var workCopy = srcDoc.duplicate("web-export-temp", true);

  workCopy.changeMode(ChangeMode.RGB);
  workCopy.convertProfile("sRGB IEC61966-2.1", Intent.RELATIVECOLORIMETRIC, true, false);

  if (workCopy.width.as("px") > 1600) {
    workCopy.resizeImage(UnitValue(1600, "px"), null, 72, ResampleMethod.BICUBICSHARPER);
  }

  var opts = new ExportOptionsSaveForWeb();
  opts.format = SaveDocumentType.JPEG;
  opts.includeProfile = true;
  opts.optimized = true;
  opts.quality = 85;

  var outName = srcDoc.name.replace(/\\.[^.]+$/, "") + "-web.jpg";
  var outFile = new File(Folder.desktop + "/" + outName);
  workCopy.exportDocument(outFile, ExportType.SAVEFORWEB, opts);

  workCopy.close(SaveOptions.DONOTSAVECHANGES);
}

exportSafeWebCopy();`,
        },
        {
          id: 'ps-delivery-checklist',
          title: 'Quy chuẩn Đóng gói Bàn giao Hồ sơ Thiết kế (Web & Nhà in Offset)',
          level: 'Dễ',
          lessons: ['ps18'],
          file: 'delivery-spec.md',
          brief: 'Khi bàn giao bộ Key Visual cuối cùng cho khách hàng (vừa chạy quảng cáo Facebook/Website, vừa đem xuống nhà in Offset in Poster khổ lớn), hãy lập bảng thông số xuất file chuẩn xác 100% cho cả 3 gói tệp.',
          steps: [
            'Gói 1 — Bản gốc lưu trữ (Master File): Định dạng `.psd` (hoặc `.psb` nếu > 2GB), giữ nguyên toàn bộ Layers, Smart Objects, Masks và đính kèm thư mục Phông chữ.',
            'Gói 2 — Bản đăng Web / Mạng xã hội: Hệ màu `sRGB` (bật Convert to sRGB + Embed Color Profile), mật độ `72 PPI`, định dạng `.jpg` / `.png` / `.webp`.',
            'Gói 3 — Bản gửi Nhà in Offset: Hệ màu `CMYK`, mật độ `300 PPI`, tràn lề `Bleed 3mm`, định dạng in ấn `.pdf` (High Quality Print / PDF/X) hoặc `.tiff`.',
          ],
          starter: `# Quy chuẩn Bàn giao Hồ sơ Thiết kế
<!-- Điền đầy đủ thông số kỹ thuật cho 3 gói bàn giao -->

1. Gói Master File (Lưu trữ & chỉnh sửa):

2. Gói Digital / Web / Social Media:

3. Gói In ấn Offset (Print-Ready):
`,
          ps: [
            ['Gói Master: Lưu định dạng .PSD / .PSB giữ nguyên Layers, Smart Objects & đính kèm Font', '/\\.(psd|psb)[\\s\\S]*(layer|smart\\s*object)/i', 'Gói Master cần lưu file .PSD (hoặc .PSB) giữ nguyên cấu trúc Layers / Smart Objects.'],
            ['Gói Web/Digital: Chuẩn hóa không gian màu sRGB, 72 PPI, xuất .JPG / .PNG / .WEBP', '/srgb[\\s\\S]*72\\s*ppi[\\s\\S]*\\.(jpg|jpeg|png|webp)/i', 'Gói Web cần ghi rõ hệ màu sRGB, 72 PPI và định dạng .jpg / .png / .webp.'],
            ['Gói In ấn Offset: Hệ màu CMYK, 300 PPI, tràn lề Bleed (2–3mm), xuất .PDF hoặc .TIFF', '/cmyk[\\s\\S]*300\\s*ppi[\\s\\S]*bleed[\\s\\S]*\\.(pdf|tif|tiff)/i', 'Gói In ấn cần đủ 4 thông số: hệ màu CMYK, 300 PPI, tràn lề Bleed và định dạng .pdf hoặc .tiff.'],
          ],
          hint: 'Ghi đầy đủ 3 gói: (1) `.psd` giữ nguyên Layers & Smart Objects; (2) `sRGB`, `72 PPI`, `.jpg`/`.png`/`.webp`; (3) `CMYK`, `300 PPI`, tràn lề `Bleed 3mm`, xuất `.pdf` hoặc `.tiff`.',
          solution: `# Quy chuẩn Bàn giao Hồ sơ Thiết kế

1. Gói Master File (Lưu trữ & chỉnh sửa):
- Lưu định dạng gốc .psd (hoặc .psb cho file lớn hơn 2GB), giữ nguyên toàn bộ cây Layers, Smart Objects, Layer Masks và đính kèm thư mục Font chữ.

2. Gói Digital / Web / Social Media:
- Xuất qua Export As với hệ màu Convert to sRGB (Embed Color Profile), thông số 72 PPI, định dạng .jpg, .png hoặc .webp tối ưu dung lượng tải trang.

3. Gói In ấn Offset (Print-Ready):
- Chuyển bản in sang hệ màu CMYK, độ phân giải chuẩn 300 PPI, chừa tràn lề Bleed 3mm cả 4 cạnh và xuất định dạng .pdf (PDF/X-1a) hoặc .tiff chất lượng cao.`,
        },
      ],
    },
  };
})();
