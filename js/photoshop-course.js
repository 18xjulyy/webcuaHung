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
          title: 'Thực hành Photoshop: Tạo File Tờ rơi A5 In ấn có Tràn lề (CMYK · 300 PPI)',
          level: 'Dễ',
          lessons: ['ps1'],
          file: 'to-roi-a5-print.psd',
          brief: 'Mở phần mềm Adobe Photoshop trên máy của bạn và khởi tạo một file thiết kế Tờ rơi khổ A5 chuẩn nhà in Offset: khổ giấy A5 gốc (14.8 × 21.0 cm) cộng thêm tràn lề xén (Bleed 3mm mỗi cạnh = thêm 0.6 cm mỗi chiều → 15.4 × 21.6 cm), độ phân giải 300 PPI, hệ màu CMYK Color, rồi lưu file .PSD thả vào khung bên phải!',
          steps: [
            'Mở Adobe Photoshop → Nhấn Ctrl + N (File > New) và đổi đơn vị kích thước sang Centimeters (cm).',
            'Nhập Width = 15.4 cm, Height = 21.6 cm (hoặc xoay ngang 21.6 × 15.4 cm — tương đương 1819 × 2551 px ở 300 PPI).',
            'Đặt Resolution = 300 Pixels/Inch và Color Mode = CMYK Color (8 bit).',
            'Tạo thêm ít nhất 1 Layer mới trên nền (ví dụ khung màu hoặc dòng chữ tiêu đề), nhấn Ctrl + S lưu file .PSD rồi kéo-thả vào khung Xưởng chấm bên phải.',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file gốc .PSD lưu từ Photoshop',
            checks: [
              ['Đúng định dạng file gốc Adobe Photoshop (.PSD)', 'd.isPsd === true', 'Hãy lưu file ở định dạng Photoshop (*.PSD) thay vì xuất JPG/PNG để hệ thống đọc được thông số gốc.'],
              ['Hệ màu chuẩn in ấn Offset: CMYK Color', 'd.colorMode === "CMYK"', 'File đang ở hệ màu khác (ví dụ RGB). Hãy vào menu Image > Mode > CMYK Color rồi bấm Ctrl + S lưu lại.'],
              ['Độ phân giải đạt chuẩn in sắc nét: 300 Pixels/Inch (PPI)', 'd.ppi >= 299 && d.ppi <= 301', 'Độ phân giải chưa đạt 300 PPI. Hãy vào Image > Image Size, bỏ chọn Resample (hoặc đặt lại) với Resolution = 300 Pixels/Inch.'],
              ['Kích thước chuẩn khổ A5 + tràn lề 3mm (15.4 × 21.6 cm ≈ 1819 × 2551 px)', '(Math.abs(d.width - 1819) <= 24 && Math.abs(d.height - 2551) <= 24) || (Math.abs(d.width - 2551) <= 24 && Math.abs(d.height - 1819) <= 24)', 'Kích thước chưa khớp 15.4 × 21.6 cm ở 300 PPI (~1819 × 2551 px). Hãy kiểm tra đơn vị trong Ctrl + N là Centimeters (không phải Inches) và Resolution là Pixels/Inch (không phải Pixels/Centimeter)!'],
            ],
          },
          hint: 'Cẩn thận lỗi kinh điển trong hộp thoại Ctrl + N của Photoshop: ô bên cạnh Resolution phải chọn là "Pixels/Inch" (nếu để nhầm "Pixels/Centimeter" số pixel sẽ bị nhân lên 2.54 lần!). Khổ A5 (14.8 × 21 cm) + 0.6 cm tràn lề = 15.4 × 21.6 cm.',
          solution: `Thao tác chuẩn trên Adobe Photoshop:
1. Nhấn Ctrl + N mở hộp thoại New Document.
2. Cột bên phải chọn đơn vị: Centimeters
   - Width: 15.4
   - Height: 21.6
   - Resolution: 300  |  Đơn vị: Pixels/Inch
   - Color Mode: CMYK Color  |  8 bit
3. Nhấn Create → Bấm phím T gõ thử 1 dòng tiêu đề "POSTER A5" (hoặc Ctrl + Shift + N tạo 1 Layer mới).
4. Nhấn Ctrl + S lưu thành file to-roi-a5.psd rồi kéo thả vào khung chấm điểm.`,
        },
        {
          id: 'ps-nondestructive-stack',
          title: 'Thực hành Photoshop: Dựng Cây Layer Non-Destructive (Smart Object + Group + Chữ)',
          level: 'Dễ',
          lessons: ['ps2', 'ps3'],
          file: 'non-destructive-layout.psd',
          brief: 'Tải ảnh mẫu Chai nước hoa bên dưới, mở trong Photoshop và tổ chức một file thiết kế chuẩn Studio không phá hủy dữ liệu gốc: có Smart Object, lớp chữ Type Layer còn sửa được nội dung, lớp chỉnh màu Adjustment Layer và gom nhóm bằng Group.',
          steps: [
            'Bấm nút tải ảnh mẫu "Chai nước hoa Studio" bên dưới (hoặc dùng ảnh sản phẩm bất kỳ của bạn) và mở trong Photoshop.',
            'Chuột phải vào Layer ảnh sản phẩm → chọn "Convert to Smart Object" để bảo toàn chất lượng khi thu phóng (Ctrl + T).',
            'Tạo ít nhất 1 Adjustment Layer (bấm biểu tượng hình tròn nửa đen trắng dưới đáy bảng Layers → chọn Curves, Levels hoặc Hue/Saturation) và 1 lớp chữ bằng Type Tool (phím T).',
            'Chọn các Layer liên quan và nhấn Ctrl + G để gom vào ít nhất 1 thư mục Group, sau đó lưu file .PSD thả vào khung chấm điểm.',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file .PSD giữ nguyên cấu trúc Layer',
            samples: [
              ['product', 'Tải ảnh mẫu: Chai nước hoa Studio (.PNG)'],
            ],
            checks: [
              ['Nộp đúng file .PSD giữ nguyên các Layer chưa bị gộp phẳng (Flatten)', 'd.isPsd && d.hasRealLayers && d.contentLayerCount >= 2', 'File chưa có cây Layer. Khi lưu Ctrl + S, nhớ tích ô "Layers" trong hộp thoại Save As của Photoshop.'],
              ['Có ít nhất 1 Layer đã chuyển thành Smart Object', 'd.smartObjects >= 1', 'Chưa phát hiện Smart Object. Hãy click chuột phải vào tên Layer ảnh trong bảng Layers → chọn "Convert to Smart Object".'],
              ['Sử dụng ít nhất 1 Adjustment Layer (Curves / Levels / Hue / Color Balance…)', 'd.adjustmentCount >= 1', 'Chưa thấy Adjustment Layer. Đừng chỉnh màu ở menu Image > Adjustments; hãy bấm nút tròn nửa đen-trắng ở đáy bảng Layers để tạo Curves hoặc Hue/Saturation.'],
              ['Có ít nhất 1 lớp chữ (Type Layer) chưa bị Rasterize & có chia Group (Ctrl + G)', 'd.textLayers >= 1 && d.groups >= 1', 'Cần có ít nhất 1 lớp chữ gõ bằng phím T (giữ nguyên chữ T, không Rasterize Type) và ít nhất 1 thư mục Group (chọn Layer rồi bấm Ctrl + G).'],
            ],
          },
          hint: 'Trong bảng Layers của Photoshop: biểu tượng góc dưới bên phải thumbnail có hình trang giấy nhỏ là Smart Object; chữ "T" lớn là Type Layer; hình thư mục là Group (Ctrl + G).',
          solution: `Cấu trúc bảng Layers mẫu trong Photoshop (từ trên xuống dưới):
📁 Group 1 (nhấn Ctrl + G để tạo thư mục)
 ├── [T] LUMIÈRE PARFUM (dùng phím T gõ tiêu đề)
 ├── [◐] Curves 1 (bấm icon tròn đen/trắng đáy bảng Layers → Curves)
 └── [▣] Chai nước hoa (chuột phải vào layer ảnh → Convert to Smart Object)
🔒 Background

Lưu file bằng Ctrl + S (.PSD) rồi thả vào khung bên phải.`,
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
          title: 'Thực hành Photoshop: Tách nền Sản phẩm bằng Pen Tool / Layer Mask & Clipping Mask',
          level: 'Vừa',
          lessons: ['ps5', 'ps6', 'ps7'],
          file: 'tach-nen-mask.psd',
          brief: 'Tải ảnh mẫu Chai nước hoa phông xanh ngọc bên dưới, mở trong Photoshop, dùng Pen Tool (P) hoặc Select and Mask để tách sạch nền bằng Mặt nạ (Layer Mask / Vector Mask — tuyệt đối không dùng tẩy Eraser), sau đó gắn 1 lớp chỉnh sáng riêng vào thân chai bằng Clipping Mask!',
          steps: [
            'Mở ảnh mẫu "Chai nước hoa Studio" trong Photoshop và nhân đôi Layer (Ctrl + J) hoặc mở khóa lớp Background.',
            'Dùng Pen Tool (P) đi đường Path quanh thân chai (nhấn Ctrl + Enter biến thành vùng chọn) hoặc dùng Object Selection / Select and Mask.',
            'Bấm biểu tượng Add Layer Mask (hình chữ nhật có lỗ tròn ở đáy bảng Layers) để ẩn phông nền xanh ngọc mà vẫn giữ nguyên 100% ảnh gốc.',
            'Tạo thêm 1 lớp phía trên thân chai (ví dụ Curves chỉnh sáng hoặc Layer vẽ ánh sáng ven) rồi nhấn Ctrl + Alt + G (hoặc giữ Alt click vào ranh giới 2 Layer) để tạo Clipping Mask. Lưu file .PSD nộp lên web!',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file .PSD có gắn Layer Mask & Clipping Mask',
            samples: [
              ['product', 'Tải ảnh mẫu: Chai nước hoa Studio (.PNG)'],
            ],
            checks: [
              ['Nộp đúng file .PSD giữ nguyên cấu trúc Layer', 'd.isPsd && d.hasRealLayers', 'Hãy lưu và nộp file gốc .PSD để hệ thống kiểm tra mặt nạ Layer Mask và Clipping Mask của bạn.'],
              ['Chủ thể được tách nền bằng Layer Mask hoặc Vector Mask (Pen Tool)', 'd.anyMasks >= 1', 'Chưa phát hiện mặt nạ tách nền! Đừng nhấn Delete hay dùng Eraser xóa nền; sau khi có vùng chọn, hãy bấm nút Add Layer Mask ở đáy bảng Layers.'],
              ['Có ít nhất 1 Layer gắn Clipping Mask (Ctrl + Alt + G) khóa vào chủ thể', 'd.clippingMasks >= 1', 'Chưa thấy Clipping Mask (mũi tên ↳ chỉ xuống). Hãy tạo 1 lớp Curves hoặc Layer hiệu ứng ngay trên layer chai nước hoa rồi bấm Ctrl + Alt + G.'],
            ],
          },
          hint: 'Nếu dùng Pen Tool ở chế độ Path: vẽ khép kín quanh chai → bấm nút "Mask" (hoặc giữ Ctrl bấm nút Add Layer Mask để tạo Vector Mask, hay Ctrl + Enter rồi bấm Add Layer Mask). Sau đó thêm Curves ở ngay trên và nhấn Ctrl + Alt + G!',
          solution: `Thao tác thực hành từng bước trên Photoshop:
1. Mở chai-nuoc-hoa-studio.png → Nhấp vào biểu tượng ổ khóa trên Background để mở thành Layer 0.
2. Nhấn phím P (Pen Tool, chế độ Path trên thanh Options) → Vẽ bám sát viền chai → Nhấn Ctrl + Enter tạo vùng chọn → Bấm nút [Add Layer Mask] dưới đáy bảng Layers.
3. Bấm nút tròn đen/trắng dưới đáy bảng Layers → Chọn Curves để làm sáng chai → Nhấn Ctrl + Alt + G để mũi tên ↳ chỉ xuống Layer chai (Clipping Mask).
4. (Tuỳ chọn) Thêm 1 lớp Solid Color mới nằm dưới cùng làm nền mới → Ctrl + S lưu file .PSD và thả vào khung chấm.`,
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
          title: 'Thực hành Photoshop: Ghép Tia sáng Nền đen (Screen), Chữ ký Nền trắng (Multiply) & Chỉnh Curves',
          level: 'Vừa',
          lessons: ['ps8', 'ps9', 'ps10'],
          file: 'blend-modes-poster.psd',
          brief: 'Không cần tách nền thủ công! Hãy tải bộ 3 nguyên liệu bên dưới (Ảnh sản phẩm + Tia sáng Flare nền đen + Chữ ký mực nền giấy trắng), đưa vào chung một file Photoshop và dùng đúng Blend Modes kết hợp Curves Adjustment Layer để hòa trộn tức thì.',
          steps: [
            'Tải 3 file ảnh mẫu bên dưới. Mở ảnh Sản phẩm làm nền trong Photoshop, sau đó kéo-thả 2 ảnh Tia sáng nền đen và Chữ ký nền trắng đè lên trên.',
            'Chọn Layer Tia sáng nền đen → Đổi Blend Mode (ô Normal ở đầu bảng Layers) sang "Screen" (hoặc "Linear Dodge (Add)") để nền đen biến mất hoàn toàn, chỉ giữ lại quầng sáng.',
            'Chọn Layer Chữ ký nền giấy trắng → Đổi Blend Mode sang "Multiply" để tờ giấy trắng biến mất hoàn toàn, chỉ giữ lại nét mực ký sắc nét.',
            'Tạo thêm 1 lớp "Curves" Adjustment Layer ở trên cùng, kéo nhẹ đường cong S-Curve tăng chiều sâu rồi nhấn Ctrl + S lưu file .PSD nộp bài!',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file .PSD chứa các lớp hòa trộn Blend Modes & Curves',
            samples: [
              ['product', '1. Ảnh nền Chai nước hoa (.PNG)'],
              ['flare-black', '2. Tia sáng Flare nền đen (.PNG)'],
              ['signature-white', '3. Chữ ký mực nền trắng (.PNG)'],
            ],
            checks: [
              ['File .PSD có tối thiểu 3 Layers nội dung độc lập', 'd.isPsd && d.contentLayerCount >= 3', 'Hãy đặt ảnh nền, lớp tia sáng, lớp chữ ký và lớp Curves trên các Layer riêng biệt trong cùng 1 file .PSD.'],
              ['Có Layer sử dụng chế độ hòa trộn khử nền đen: Screen hoặc Linear Dodge', 'd.layers.some(l => l.blendMode === "Screen" || l.blendMode === "Linear Dodge" || l.blendMode === "Lighten" || l.blendMode === "Color Dodge")', 'Chưa thấy Layer nào đặt chế độ Screen hoặc Linear Dodge! Hãy chọn layer Tia sáng nền đen và đổi ô Normal thành Screen.'],
              ['Có Layer sử dụng chế độ hòa trộn khử nền trắng: Multiply (hoặc Darken)', 'd.layers.some(l => l.blendMode === "Multiply" || l.blendMode === "Darken" || l.blendMode === "Linear Burn")', 'Chưa thấy Layer nào đặt chế độ Multiply! Hãy chọn layer Chữ ký nền trắng và đổi ô Normal thành Multiply.'],
              ['Có sử dụng lớp điều chỉnh ánh sáng Curves Adjustment Layer', 'd.adjustments.includes("Curves")', 'Chưa thấy lớp Curves Adjustment Layer! Bấm nút tròn nửa đen-trắng ở đáy bảng Layers và chọn Curves.'],
            ],
          },
          hint: 'Ghi nhớ quy tắc vật lý của Blend Modes: nhóm Lighten / Screen luôn làm MÀU ĐEN trong suốt; nhóm Darken / Multiply luôn làm MÀU TRẮNG trong suốt.',
          solution: `Cấu trúc bảng Layers cần dựng trên Photoshop:
1. [◐] Curves 1 (Adjustment Layer — kéo nhẹ S-Curve tăng tương phản)
2. [▣] chu-ky-muc-nen-trang  — Blend Mode: Multiply
3. [▣] anh-sang-flare-nen-den — Blend Mode: Screen
4. [▣] chai-nuoc-hoa-studio   — Blend Mode: Normal

Lưu Ctrl + S thành file .PSD rồi thả vào khung bên phải.`,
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
          title: 'Thực hành Photoshop: Dựng Tháp Retouch Da (Frequency Separation + Dodge & Burn)',
          level: 'Khó',
          lessons: ['ps11', 'ps12', 'ps13'],
          file: 'portrait-retouch.psd',
          brief: 'Mở ảnh mẫu Chân dung luyện Retouch (hoặc ảnh chân dung bất kỳ) trong Photoshop, thực hành nhặt sạch đốm mụn trên Layer rỗng, dựng cặp Layer tách tần số Frequency Separation (với lớp High Frequency ở chế độ Linear Light) và tạo lớp Dodge & Burn tôn khối khuôn mặt!',
          steps: [
            'Mở ảnh chân dung trong Photoshop → Tạo 1 Layer rỗng mới (Ctrl + Shift + N), chọn Spot Healing Brush (J) bật "Sample All Layers" trên thanh Options để chấm sạch các đốm mụn.',
            'Nhân đôi 2 bản từ ảnh đã sạch mụn đặt tên "Low" (làm mờ nhẹ bằng Filter > Blur > Gaussian Blur 6px) và "High" (vào Image > Apply Image: Layer = Low, Blending = Subtract, Scale = 2, Offset = 128 → Đổi Blend Mode của lớp High sang "Linear Light").',
            'Tạo cặp lớp Curves Adjustment Layer đặt tên "Dodge" (kéo sáng nhẹ, nhấn Ctrl + I đảo mặt nạ đen) và "Burn" (kéo tối nhẹ, Ctrl + I đảo mặt nạ đen) — hoặc tạo lớp 50% Gray ở chế độ Soft Light / Overlay để vuốt khối sáng tối.',
            'Gom nhóm Retouch bằng Ctrl + G, lưu file .PSD và kéo-thả vào khung bên phải để chấm cấu trúc!',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file .PSD chứa tháp Layer Retouch chân dung',
            samples: [
              ['portrait', 'Tải ảnh mẫu: Chân dung luyện Retouch (.PNG)'],
            ],
            checks: [
              ['File .PSD bảo toàn ảnh gốc với tối thiểu 4 Layers xử lý riêng biệt', 'd.isPsd && d.contentLayerCount >= 4', 'Cần ít nhất 4 Layers (Ảnh gốc, lớp chấm mụn / Low & High Frequency, lớp Dodge & Burn) — không gộp Flatten!'],
              ['Có lớp chi tiết hạt da (High Frequency) đặt chế độ hòa trộn Linear Light', 'd.layers.some(l => l.blendMode === "Linear Light" || l.blendMode === "Vivid Light")', 'Trong kỹ thuật Frequency Separation, lớp High Frequency cần đổi Blend Mode từ Normal sang "Linear Light".'],
              ['Có lớp Dodge & Burn (Curves có mặt nạ hoặc Layer chế độ Soft Light / Overlay)', 'd.adjustments.filter(a => a === "Curves").length >= 1 || d.layers.some(l => l.blendMode === "Soft Light" || l.blendMode === "Overlay")', 'Hãy tạo ít nhất 1 lớp Curves Adjustment Layer (hoặc lớp 50% Gray chế độ Soft Light / Overlay) để làm Dodge & Burn.'],
            ],
          },
          hint: 'Công thức chuẩn của Apply Image cho ảnh 8-bit trong Frequency Separation: Layer = [Tên lớp Low], Blending = Subtract, Scale = 2, Offset = 128. Bấm OK xong đổi ngay Blend Mode của lớp High sang "Linear Light" thì ảnh sẽ trông giống hệt ban đầu!',
          solution: `Cấu trúc cây Layer chuẩn trong Photoshop:
📁 Retouch Group (Ctrl + G)
 ├── [◐] Burn (Curves kéo tối + Ctrl+I đảo mặt nạ đen, cọ trắng Flow 2%)
 ├── [◐] Dodge (Curves kéo sáng + Ctrl+I đảo mặt nạ đen, cọ trắng Flow 2%)
 ├── [▣] High Frequency — Blend Mode: Linear Light (Apply Image từ lớp Low)
 ├── [▣] Low Frequency  — Blend Mode: Normal (Gaussian Blur 6px, dùng Mixer Brush/Lasso Blur làm đều da)
 └── [▣] Blemish Clean  — Blank Layer nhặt mụn (Spot Healing: Sample All Layers)
🔒 Background (giữ nguyên để Alt+Click so sánh Before/After)`,
        },
        {
          id: 'ps-retouch-project',
          title: 'Thực hành Photoshop: Xóa sạch Vật thể thừa không phá hủy ảnh gốc',
          level: 'Dễ',
          lessons: ['ps11'],
          file: 'clean-background.psd',
          brief: 'Tải ảnh mẫu "Bối cảnh thiên nhiên" có chứa tấm biển báo màu đỏ thừa ở tiền cảnh. Hãy mở trên Photoshop và xóa sạch tấm biển báo + cột sắt sao cho thảm cỏ và dãy núi liền mạch tự nhiên mà ảnh gốc bên dưới vẫn còn nguyên vẹn!',
          steps: [
            'Tải ảnh mẫu "Bối cảnh thiên nhiên" bên dưới và mở trong Adobe Photoshop.',
            'Tạo một Layer rỗng mới đặt tên "Clean" (hoặc nhân đôi Background bằng Ctrl + J) — tuyệt đối không xóa trực tiếp trên lớp Background gốc.',
            'Sử dụng Spot Healing Brush, Clone Stamp (giữ Alt lấy mẫu vùng cỏ/núi lân cận), Content-Aware Fill hoặc Remove Tool để xóa sạch biển báo màu đỏ và chiếc cột.',
            'Lưu file .PSD (có tối thiểu 2 Layers để đối chiếu Before / After) rồi thả vào khung bên phải!',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file .PSD xóa vật thể trên Layer riêng',
            samples: [
              ['landscape-clean', 'Tải ảnh mẫu: Bối cảnh có biển báo thừa (.PNG)'],
            ],
            checks: [
              ['Đúng định dạng gốc .PSD từ Adobe Photoshop', 'd.isPsd === true', 'Vui lòng lưu file dưới dạng .PSD để giữ lớp đối chiếu Before / After.'],
              ['Thực hiện xóa vật thể không phá hủy (giữ lại ảnh gốc + ít nhất 1 Layer chỉnh sửa phía trên)', 'd.hasRealLayers && d.contentLayerCount >= 2', 'File chỉ có 1 Layer duy nhất. Hãy nhân đôi ảnh gốc (Ctrl + J) hoặc tạo Blank Layer mới (bật Sample All Layers) để sửa không phá hủy ảnh gốc nhé!'],
              ['Kích thước khung hình giữ nguyên độ nét gốc (>= 1000 × 1000 px)', 'd.width >= 1000 && d.height >= 1000', 'Đừng thu nhỏ kích thước ảnh gốc khi xóa vật thể (kích thước mẫu là 1200 × 1200 px).'],
            ],
          },
          hint: 'Khi xóa vật thể cắt ngang qua đường ranh giới giữa núi và thảm cỏ, dùng Clone Stamp (phím S): giữ Alt click đúng vào đường ranh giới cỏ-núi bên cạnh để gióng thẳng hàng rồi mới tô đè lên chiếc cột!',
          solution: `Thao tác nhanh trên Photoshop:
1. Mở boi-canh-thien-nhien.png trong Photoshop.
2. Nhấn Ctrl + Shift + N tạo Layer mới đặt tên "Remove Sign".
3. Chọn Clone Stamp Tool (S) hoặc Spot Healing Brush (J) → Trên thanh Options phía trên cùng, đổi Sample thành "Current & Below" (hoặc "All Layers").
4. Chấm và đắp cỏ/núi xóa sạch tấm biển "XÓA BỎ" cùng chân cột → Nhấn Ctrl + S lưu file .PSD và thả vào khung chấm.`,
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
          title: 'Thực hành Photoshop: Ghép Sản phẩm vào Bối cảnh Thiên nhiên (Khớp sáng + Bóng đổ)',
          level: 'Khó',
          lessons: ['ps15', 'ps16'],
          file: 'product-compositing.psd',
          brief: 'Tải bộ đôi ảnh "Bối cảnh thiên nhiên" và "Chai nước hoa Studio", thực hành ghép chai nước hoa đặt lên thảm cỏ giữa thiên nhiên sao cho hòa quyện hoàn hảo nhờ Layer Mask, lớp chỉnh màu gắn Clipping Mask và lớp bóng đổ chế độ Multiply!',
          steps: [
            'Mở ảnh "Bối cảnh thiên nhiên" làm nền trong Photoshop, sau đó kéo ảnh "Chai nước hoa Studio" vào (tự động là Smart Object) và tách sạch phông xanh của chai bằng Layer Mask.',
            'Tạo ít nhất 1 lớp Adjustment Layer (Curves hoặc Color Balance) ngay trên Layer chai nước hoa và nhấn Ctrl + Alt + G (Clipping Mask) để khớp độ sáng & ánh nắng vàng ấm của bối cảnh.',
            'Tạo 1 Layer mới ngay dưới chân chai nước hoa, đổi Blend Mode sang "Multiply" rồi dùng Brush đen mềm bẹt dẹt (hoặc đổ bóng) vẽ lớp bóng tiếp xúc (Contact Shadow) dưới đáy chai.',
            'Lưu file .PSD hoàn chỉnh và thả vào khung chấm điểm!',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file .PSD ghép cảnh hoàn chỉnh',
            samples: [
              ['landscape-clean', '1. Ảnh nền Bối cảnh thiên nhiên (.PNG)'],
              ['product', '2. Ảnh chủ thể Chai nước hoa (.PNG)'],
            ],
            checks: [
              ['File .PSD có đầy đủ các lớp ghép cảnh (>= 3 Layers)', 'd.isPsd && d.contentLayerCount >= 3', 'Cần có ít nhất 3 Layers riêng biệt: Bối cảnh nền, Chủ thể sản phẩm và Bóng đổ / Lớp chỉnh sáng.'],
              ['Chủ thể được tách nền không phá hủy bằng Layer Mask hoặc Vector Mask', 'd.anyMasks >= 1', 'Hãy tách nền chai sản phẩm bằng Layer Mask hoặc Vector Mask thay vì xóa trực tiếp.'],
              ['Có lớp chỉnh màu/sáng gắn Clipping Mask (Ctrl + Alt + G) vào riêng chủ thể', 'd.clippingMasks >= 1', 'Hãy thêm 1 lớp Curves hoặc Color Balance ngay trên chủ thể rồi nhấn Ctrl + Alt + G để khớp màu với bối cảnh mà không làm đổi màu nền.'],
              ['Có lớp Bóng đổ (Shadow) đặt chế độ hòa trộn Multiply', 'd.layers.some(l => l.blendMode === "Multiply")', 'Hãy tạo 1 Layer bóng đổ dưới đáy chai và đổi Blend Mode sang "Multiply" để bóng hòa tự nhiên vào thảm cỏ.'],
            ],
          },
          hint: 'Mẹo vẽ Contact Shadow siêu thật: Tạo Layer mới dưới đáy chai → Chọn Brush tròn mềm màu đen → Trong bảng Brush Settings bóp dẹt vòng tròn cọ nằm ngang → Chấm 1 điểm đậm sát khe đáy chai, chấm 1 điểm to hơn mờ hơn tỏa ra xa theo hướng ngược mặt trời → Đổi Blend Mode sang Multiply!',
          solution: `Cấu trúc cây Layer chuẩn cho bài Ghép cảnh (từ trên xuống dưới):
1. [◐]↳ Curves / Color Balance (Clipping Mask Ctrl+Alt+G khớp ánh nắng cho chai)
2. [▣] Chai nước hoa + [Layer Mask tách nền]
3. [▣] Contact & Cast Shadow — Blend Mode: Multiply (nằm ngay dưới chai)
4. [▣] Bối cảnh thiên nhiên (đã xóa biển báo thừa)

Nhấn Ctrl + S lưu file .PSD rồi thả vào khung bên phải.`,
        },
        {
          id: 'ps-banner-project',
          title: 'Thực hành Photoshop: Thiết kế Banner Quảng cáo Vuông 1200 × 1200 px hoàn chỉnh',
          level: 'Vừa',
          lessons: ['ps14', 'ps15'],
          file: 'social-banner-1200.psd',
          brief: 'Vận dụng tư duy bố cục và Typography của Thùy Uyên & Design AZ để tự tay thiết kế một Banner Social Media hoàn chỉnh đúng chuẩn 1200 × 1200 px (hệ màu RGB), phân cấp ít nhất 2 lớp chữ (Tiêu đề + Mô tả/CTA), chủ thể Smart Object và chia Group gọn gàng!',
          steps: [
            'Nhấn Ctrl + N tạo khung thiết kế vuông Width = 1200 Pixels, Height = 1200 Pixels, Resolution = 72 Pixels/Inch, Color Mode = RGB Color.',
            'Đưa ảnh sản phẩm (dùng ảnh Chai nước hoa mẫu hoặc sản phẩm bất kỳ bạn thích) vào thiết kế dưới dạng Smart Object, thêm nền chuyển sắc / hiệu ứng ánh sáng.',
            'Dùng công cụ Type Tool (phím T) thiết kế tối thiểu 2 lớp chữ riêng biệt để phân cấp thị giác: 1 Tiêu đề chính lớn đậm và 1 Dòng phụ đề / Nút kêu gọi hành động (CTA).',
            'Gom các thành phần vào ít nhất 1 Group (Ctrl + G), lưu file gốc .PSD và thả vào khung bên phải!',
          ],
          psd: {
            accept: '.psd,.psb',
            formatLabel: 'Nộp file thiết kế Banner .PSD (1200 × 1200 px)',
            samples: [
              ['product', 'Tải ảnh mẫu: Chai nước hoa Studio (.PNG)'],
              ['flare-black', 'Tải hiệu ứng: Tia sáng Flare (.PNG)'],
            ],
            checks: [
              ['Kích thước chuẩn Banner Social vuông: 1200 × 1200 px · Hệ màu RGB', 'd.isPsd && Math.abs(d.width - 1200) <= 4 && Math.abs(d.height - 1200) <= 4 && d.colorMode === "RGB"', 'File cần là .PSD kích thước đúng 1200 × 1200 Pixels và ở hệ màu RGB Color (Image > Mode > RGB Color).'],
              ['Sản phẩm / hình ảnh được quản lý dưới dạng Smart Object', 'd.smartObjects >= 1', 'Hãy chuyển Layer hình ảnh sản phẩm thành Smart Object (Chuột phải > Convert to Smart Object).'],
              ['Phân cấp Typography với tối thiểu 2 lớp chữ (Type Layers) còn sửa được nội dung', 'd.textLayers >= 2', 'Banner cần ít nhất 2 lớp chữ Type Layer riêng biệt (ví dụ: 1 lớp Tiêu đề lớn + 1 lớp Mô tả hoặc chữ trên nút CTA, không Rasterize chữ).'],
              ['Tổ chức cây Layer chuyên nghiệp có chia thư mục Group (Ctrl + G)', 'd.groups >= 1', 'Hãy chọn các Layer cùng cụm (ví dụ cụm Chữ hoặc cụm Nền) và nhấn Ctrl + G tạo ít nhất 1 Group.'],
            ],
          },
          hint: 'Khi kéo ảnh từ ngoài Explorer thẳng vào một file Photoshop đang mở sẵn, Photoshop sẽ tự động biến ảnh đó thành Smart Object ngay lập tức!',
          solution: `Gợi ý bố cục Banner 1200 × 1200 px trên Photoshop:
- Khởi tạo: Ctrl + N → 1200 × 1200 Pixels · 72 PPI · RGB Color.
- 📁 Group [TEXT & CTA] (Ctrl + G)
   ├── [T] MUA NGAY - GIẢM 30% (Font đậm vừa, đặt trên khung nút Shape bo góc)
   ├── [T] Hương thơm tinh tế lưu hương 12 giờ (Font mảnh, cỡ 28pt)
   └── [T] LUMIÈRE GOLD (Font dày ExtraBold, cỡ 84pt, Tracking +40)
- 📁 Group [PRODUCT]
   ├── [▣] Tia sáng Flare (Blend Mode: Screen)
   └── [▣] Chai nước hoa (Smart Object + Layer Mask)
- [◐] Gradient Fill / Background tối sang trọng.`,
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
          title: 'Thực hành Photoshop: Xuất Sticker Sản phẩm Nền trong suốt (.PNG Alpha)',
          level: 'Dễ',
          lessons: ['ps17', 'ps18'],
          file: 'product-cutout.png',
          brief: 'Khách hàng Thương mại điện tử cần một file ảnh sản phẩm ĐÃ TÁCH SẠCH NỀN (nền caro trong suốt thực sự) để chèn lên Website mà không bị dính khung màu trắng. Hãy tách nền trên Photoshop và dùng Export As để xuất ra đúng file .PNG có kênh Alpha trong suốt!',
          steps: [
            'Mở file sản phẩm đã tách nền ở bài trước (hoặc mở ảnh mẫu "Chai nước hoa Studio" và tách nền bằng Layer Mask / Remove Background).',
            'Tắt con mắt ẩn toàn bộ các Layer phông nền phía dưới đi sao cho xung quanh sản phẩm hiện rõ lớp lưới ô vuông caro trắng-xám (Transparency).',
            'Vào menu File > Export > Export As... (hoặc Ctrl + Alt + Shift + W), chọn Format: PNG, bật tích dấu kiểm "Transparency" và "Convert to sRGB".',
            'Xuất file .PNG ra máy và kéo-thả file .PNG đó vào khung bên phải để hệ thống quét kiểm tra kênh Alpha trong suốt!',
          ],
          psd: {
            accept: '.png,.webp',
            formatLabel: 'Nộp file ảnh xuất .PNG (hoặc .WEBP) có nền trong suốt',
            samples: [
              ['product', 'Tải ảnh mẫu: Chai nước hoa Studio (.PNG)'],
            ],
            checks: [
              ['Định dạng ảnh xuất hỗ trợ kênh trong suốt (.PNG hoặc .WEBP)', 'd.ext === "png" || d.ext === "webp"', 'Định dạng .JPG không bao giờ lưu được nền trong suốt (sẽ tự biến thành nền trắng). Hãy chọn Format: PNG trong hộp thoại Export As!'],
              ['Phát hiện kênh Alpha nền trong suốt thực sự ở vùng biên xung quanh chủ thể', 'd.hasTransparency === true && d.cornerTransparent === true', 'Ảnh .PNG của bạn vẫn đang bị phủ kín nền đặc ở các góc! Hãy nhớ tắt biểu tượng con mắt của Layer Background trước khi bấm Export As và tích chọn ô "Transparency".'],
              ['Độ phân giải ảnh rõ nét (cạnh ngắn >= 500 px)', 'Math.min(d.width, d.height) >= 500', 'Ảnh xuất ra quá nhỏ (< 500px). Hãy giữ kích thước chiều ngang/dọc từ 500px trở lên để hiển thị sắc nét trên Web.'],
            ],
          },
          hint: 'Lỗi hay gặp nhất: đã tách nền bằng Layer Mask nhưng quên TẮT CON MẮT của lớp Background màu trắng ở dưới cùng, khiến file PNG xuất ra vẫn dính nền trắng!',
          solution: `Thao tác xuất PNG trong suốt chuẩn trên Photoshop:
1. Mở file thiết kế sản phẩm đã có Layer Mask tách nền.
2. Nhìn bảng Layers: tắt con mắt (Eye icon) của lớp Background bên dưới → Kiểm tra màn hình đã hiện lưới caro trắng-xám quanh sản phẩm.
3. Nhấn Ctrl + Alt + Shift + W (File > Export > Export As...):
   - Format: PNG
   - Transparency: [✓] Bật tích
   - Color Space: [✓] Convert to sRGB
4. Bấm Export lưu file .png rồi thả vào khung bên phải.`,
        },
        {
          id: 'ps-delivery-checklist',
          title: 'Thực hành Photoshop: Xuất Banner Web chuẩn Ngang 1600 px tối ưu dung lượng (.JPG)',
          level: 'Vừa',
          lessons: ['ps17', 'ps18'],
          file: 'hero-web-1600.jpg',
          brief: 'Ở bước cuối cùng trước khi bàn giao ảnh Hero Website hoặc chạy Action hàng loạt, bạn cần xuất ra một file ảnh .JPG (hoặc .WEBP) có chiều ngang chuẩn xác 1600 px, chuyển sang hệ màu sRGB và tối ưu dung lượng nhẹ dưới 1.5 MB để trang web tải tức thì!',
          steps: [
            'Mở bất kỳ thiết kế hoặc ảnh phong cảnh/banner nào của bạn trong Adobe Photoshop.',
            'Vào menu File > Export > Export As... (Ctrl + Alt + Shift + W) hoặc Save for Web (Legacy) (Ctrl + Alt + Shift + S) — cách này giúp xuất bản sao chuẩn 1600px mà KHÔNG làm giảm kích thước file .PSD gốc đang mở!',
            'Chọn Format: JPG (Quality khoảng 75% – 85%), nhập Image Size Width = 1600 px, tích chọn "Convert to sRGB" và "Embed Color Profile".',
            'Xuất file .JPG và kéo-thả vào khung bên phải để kiểm tra kích thước & dung lượng!',
          ],
          psd: {
            accept: '.jpg,.jpeg,.webp,.png',
            formatLabel: 'Nộp file ảnh Web đã xuất (.JPG / .WEBP · ngang 1600 px)',
            samples: [
              ['landscape-clean', 'Tải ảnh mẫu: Phong cảnh thiên nhiên (.PNG)'],
            ],
            checks: [
              ['Định dạng nén tối ưu cho ảnh Web (.JPG hoặc .WEBP)', 'd.ext === "jpg" || d.ext === "webp"', 'Với ảnh chụp / banner không cần nền trong suốt, hãy xuất định dạng .JPG (hoặc .WEBP) thay vì .PNG để dung lượng nhẹ hơn gấp 4–5 lần.'],
              ['Chiều ngang ảnh đúng chuẩn 1600 Pixels', 'Math.abs(d.width - 1600) <= 4', 'Chiều ngang ảnh hiện tại chưa đúng 1600 px. Trong cửa sổ Export As, hãy gõ Width = 1600 ở mục Image Size trước khi bấm Export.'],
              ['Dung lượng file tối ưu chuẩn tốc độ tải Web (nhỏ hơn 1.5 MB)', 'd.fileSize > 0 && d.fileSize <= 1536 * 1024', 'File ảnh đang nặng trên 1.5 MB. Hãy giảm thanh trượt Quality trong Export As xuống mức 75% – 85% để mắt thường vẫn thấy nét căng mà dung lượng siêu nhẹ!'],
            ],
          },
          hint: 'Trong cửa sổ Export As (Ctrl + Alt + Shift + W), bạn có thể nhìn ngay con số dung lượng dự kiến ở cột bên trái khi kéo thanh Quality (mức 80% thường chỉ nặng khoảng 150 KB – 450 KB cho ảnh 1600px).',
          solution: `Thao tác xuất ảnh Web chuẩn xác trên Photoshop:
1. Mở file thiết kế trong Photoshop.
2. Nhấn Ctrl + Alt + Shift + W (File > Export > Export As...):
   - File Settings: Format = JPG  |  Quality = 80% (hoặc Good / Very Good)
   - Image Size: Width = 1600 px (Height tự động co theo tỷ lệ)
   - Color Space: [✓] Convert to sRGB  |  [✓] Embed Color Profile
3. Nhấn Export lưu file .jpg rồi thả vào khung bên phải.`,
        },
      ],
    },
  };
})();
