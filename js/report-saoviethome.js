(function () {
  var GROUPS = [
    {
      k: "now",
      label: "Làm ngay",
      hint: "Lỗi chắc chắn có và ảnh hưởng rộng",
    },
    {
      k: "month",
      label: "Trong tháng này",
      hint: "Cải thiện nền tảng kỹ thuật và nội dung",
    },
    {
      k: "later",
      label: "Sau đó",
      hint: "Giá trị thấp hơn hoặc cần điều kiện đi kèm",
    },
  ];
  var TASKS = [
    {
      "g": "now",
      "t": "Dọn Tag Manager: gỡ thẻ Universal Analytics, đặt sự kiện chuyển đổi",
      "tag": [
        "warn",
        "Còn lại sau khi cài Site Kit"
      ],
      "why": "Site Kit đã cài và GA4 (<code>G-JDQTZ90KX9</code>) đã chạy, nhưng container <code>GTM-T5ZGHG9</code> (chèn qua WPCode) vẫn có thẻ Universal Analytics đã ngừng ghi từ 7/2023. Chưa gỡ được vì chưa có tài khoản Tag Manager. Meta Pixel cũng được chèn trực tiếp qua WPCode, nên có thể đang đếm đôi nếu container cũng có Pixel. Sự kiện chuyển đổi duy nhất trong GA4 là <code>purchase</code> do Site Kit tạo sẵn, trong khi website không bán hàng.",
      "how": "Người có quyền Tag Manager gỡ thẻ Universal Analytics và kiểm tra Meta Pixel có trùng không. Trong GA4, bỏ <code>purchase</code> khỏi sự kiện chuyển đổi và đặt sự kiện cho form liên hệ, bấm gọi, bấm Zalo.",
      "verify": "GA4 Realtime (cửa sổ ẩn danh) thấy lượt truy cập và sự kiện liên hệ; Tag Manager không còn thẻ UA; Pixel chỉ được đếm một lần.",
      "who": "Quản trị, người có quyền GTM",
      "src": "OpenSEO (đo lường GA4), HTML trang chủ, WPCode (28/11)"
    },
    {
      "g": "now",
      "t": "Chuyển hướng 9 URL 404 còn lại",
      "tag": [
        "warn",
        "Chờ người làm nội dung xác nhận đích"
      ],
      "why": "Audit 28/11 còn 93 liên kết hỏng và 9 trang 4xx, trỏ tới đúng 9 URL chưa chuyển hướng (ví dụ <code>/cac-mau-ban-ghe-an-go-oc-cho-cao-cap-2023/</code>, <code>/xuong-noi-that-saoviethome/</code>, <code>/tu-ruou-go-oc-cho/</code>). Đã có đích đề xuất theo chủ đề cho từng URL, nhưng đích là phỏng đoán (bài cũ đã đổi tên), một URL (<code>/nha-anh-duc-bac-ninh/</code>) không thấy bài khớp.",
      "how": "Người làm nội dung chốt đích cho 9 URL (file <code>saoviethome-redirects-can-xac-nhan.csv</code> trong thư mục temp), rồi nhập vào danh sách Cloudflare Bulk Redirects như 17 URL đã làm.",
      "verify": "Audit sau không còn liên kết hỏng và trang 4xx; các URL cũ trả 301 về đúng trang đích.",
      "who": "Nội dung chọn đích, quản trị Cloudflare",
      "src": "OpenSEO (audit 28/11), kiểm tra trực tiếp"
    },
    {
      "g": "month",
      "t": "Xử lý title, meta description trùng và 13 trang thiếu meta (chờ quyết định về nội dung)",
      "tag": [
        "warn",
        "Một phần cần người làm nội dung"
      ],
      "why": "8 title trùng: 3 cặp trang danh mục dự án (<code>/du-an-thi-cong-noi-that-go-oc-cho/…</code> và <code>/du-an-thiet-ke-noi-that-go-oc-cho/…</code> cho biệt thự, chung cư, nhà phố) và 1 cặp sản phẩm <code>sofa-go-oc-cho-ma-sfb-15</code> với <code>sfb-15-2</code>. 18 meta trùng: nhóm sản phẩm kệ tivi, sofa, giường (cùng một mô tả cho 4 đến 5 trang), bàn thờ, hai trang danh mục phòng bếp và phòng khách. Ngoài ra còn 13 trang thiếu meta description: 6 danh mục dự án (<code>/du-an-thi-cong-noi-that-go-oc-cho/</code> và <code>/du-an-thiet-ke-noi-that-go-oc-cho/</code>: biệt thự, chung cư, nhà phố), 4 danh mục sản phẩm (tủ rượu, bàn phấn, giường ngủ, tủ quần áo), <code>/tin-tuc/</code>, <code>/tag/trang-chu/</code> và <code>/uncategorized/</code>.",
      "how": "Danh mục dự án: đặt title riêng cho từng trang trong Rank Math (có thể phân biệt \"thi công\" và \"thiết kế\"). Sản phẩm: viết meta riêng cho từng mã hoặc xóa meta để Google tự lấy. Cặp sfb-15: quyết định giữ bản nào rồi 301 bản còn lại, việc này cần người làm nội dung.",
      "verify": "Audit sau không còn báo title và meta description trùng.",
      "who": "Nội dung, SEO",
      "src": "OpenSEO (audit 28/11)"
    },
    {
      "g": "month",
      "t": "Chọn H1 có từ khóa cho trang chủ, Shop, danh mục và tag",
      "tag": [
        "warn",
        "Cần người làm nội dung"
      ],
      "why": "H1 hiện là chuỗi kỹ thuật, chưa có từ khóa: trang chủ là 'Một thành viên của Sao Mộc Vương Group (SMV Group)', <code>/shop/</code> là 'Shop', danh mục và tag sản phẩm có tiền tố 'Danh mục:' và 'Thẻ:' (Elementor tự ghép). Danh mục 'Biệt Thự', 'Chung Cư', 'Nhà Phố' trùng tên giữa nhóm thi công và nhóm thiết kế.",
      "how": "Người làm nội dung chọn H1 cho từng loại trang. Trang chủ: đổi chữ trong ô tiêu đề của widget giới thiệu hoặc thêm widget Heading H1. Tiền tố 'Danh mục:' và 'Thẻ:': thay widget Archive Title bằng Heading với dynamic tag Archive Title (tắt phần ngữ cảnh). Tên danh mục trùng: thêm 'thi công' hoặc 'thiết kế' vào tên.",
      "verify": "Curl các trang mẫu thấy H1 đúng ý; H1 không trùng giữa các danh mục.",
      "who": "Nội dung, lập trình web",
      "src": "Kiểm tra trực tiếp (28/11)"
    },
    {
      "g": "later",
      "t": "URL tham số <code>?shop_view=</code> và <code>?per_row=</code> (ưu tiên thấp)",
      "tag": [
        "ok",
        "Đề xuất đóng"
      ],
      "why": "Nút đổi cách xem trên <code>/shop/</code> là link thật (rel=nofollow, canonical về URL sạch). Search Console (29/10 đến 25/11) có khoảng 20 URL kiểu này (thêm cả <code>?per_page=</code>), dưới 100 lượt hiển thị tổng cộng và 0 lượt nhấp. Audit đã loại các URL này. Chặn bằng robots.txt có thể làm Google không đọc được canonical.",
      "how": "Không cần làm. Chỉ cân nhắc chặn trong robots.txt hoặc cho FlyingPress cache các tham số này nếu sau này thấy máy chủ chậm do bot.",
      "verify": "Không có yêu cầu kiểm tra.",
      "who": "SEO, quản trị website",
      "src": "OpenSEO (Search Console), kiểm tra trực tiếp"
    },
    {
      "g": "later",
      "t": "Cho phép phóng to trên điện thoại",
      "why": "Thẻ viewport đang đặt <code>maximum-scale=1.0, user-scalable=no</code>, chặn người dùng phóng to chữ và ảnh. Ảnh nội thất cần phóng to để xem chi tiết.",
      "how": "Đổi thành <code>width=device-width, initial-scale=1</code>. Theme Woodmart in thẻ này, tùy chọn nằm trong Theme settings. Ở Mộc Chất, việc lưu Theme settings bị chặn vì <code>max_input_vars = 1000</code> trong khi form gửi hơn 1.000 trường; có thể gặp lại lỗi này ở đây, khi đó cần host nâng giới hạn.",
      "verify": "Lighthouse không còn báo lỗi viewport trong mục truy cập.",
      "who": "Lập trình web",
      "src": "curl (trang chủ)"
    },
    {
      "g": "later",
      "t": "Kiểm tra heading nhảy cấp còn lại (103 trang), meta dài (153) và meta ngắn (4)",
      "why": "Mức thông tin. Sau khi đổi 3 info box ở header và tiêu đề trang chủ từ H4 sang div, số trang nhảy cấp giảm từ 172 xuống 103. Phần còn lại chủ yếu là H3 'GIỚI THIỆU…' và 'Phương thức đặt mua' trong mô tả từng sản phẩm, và bài viết tự gõ; đã quyết không sửa vì không có chỗ sửa chung.",
      "how": "Không cần làm thêm. Nếu muốn giảm tiếp, thêm vào đoạn mã WPCode 13503 một bộ lọc đổi H3 đầu tiên trong mô tả sản phẩm thành H2 (cần kiểm tra cỡ chữ). Meta dài và ngắn sửa cùng lúc khi viết lại meta cho trang trùng.",
      "verify": "Audit sau giảm số trang nhảy cấp heading.",
      "who": "Lập trình web",
      "src": "OpenSEO",
      "tag": [
        "ok",
        "Đã giảm từ 172"
      ]
    },
    {
      "g": "later",
      "t": "Xử lý trang còn thiếu H1 (<code>/tag/trang-chu/</code>)",
      "why": "Audit 28/11 14:40 còn báo <code>/tag/trang-chu/</code> thiếu H1 (trang tác giả đã được loại khỏi audit). Trang này dùng mẫu thẻ bài viết khác mẫu đã thêm H1 và ít giá trị tìm kiếm.",
      "how": "Kiểm tra mẫu thẻ bài viết, thêm Archive Title H1 hoặc đặt noindex nếu không cần lập chỉ mục.",
      "verify": "Audit sau không còn báo thiếu H1.",
      "who": "Lập trình web",
      "src": "OpenSEO (audit 28/11 14:40)"
    },
    {
      "g": "later",
      "t": "Phản hồi chậm tăng từ 1 lên 193 trang",
      "tag": [
        "warn",
        "Chưa rõ nguyên nhân"
      ],
      "why": "Mức thông tin. Audit 14:40 báo 193 trang phản hồi chậm (mẫu 4 trang sản phẩm: 3,9 đến 5,4 giây), trong khi audit 04:58 chỉ có 1. Số vẫn cao ở hai audit liên tiếp (198 và 193). Có thể cache FlyingPress chưa được dựng lại sau lần xóa gần nhất nên bot gặp trang chưa cache; chưa kiểm tra.",
      "how": "Dùng tính năng preload cache của FlyingPress sau khi xóa cache, rồi chạy lại audit. Nếu số vẫn cao, đo thời gian phản hồi một vài trang sản phẩm có và không có cache.",
      "verify": "Audit sau lần xóa cache cuối chỉ còn vài trang chậm.",
      "who": "Quản trị website",
      "src": "OpenSEO (audit 28/11 14:40)"
    },
    {
      "g": "later",
      "t": "Bật HSTS",
      "why": "Phản hồi của trang chủ không có header Strict-Transport-Security. Đây là bảo mật nâng cao, chỉ nên bật sau khi chắc chắn HTTPS chạy ổn trên toàn site.",
      "how": "Bật HSTS ở Cloudflare hoặc máy chủ.",
      "verify": "Header Strict-Transport-Security xuất hiện trong phản hồi.",
      "who": "Lập trình web, hosting",
      "src": "curl"
    },
    {
      "g": "later",
      "t": "Đo tốc độ trang chủ và trang sản phẩm (Lighthouse)",
      "why": "Các lần audit không chạy Lighthouse nên chưa có số đo LCP, CLS. Trang chủ tải 47 ảnh và nhiều ảnh JPG khổ lớn (ví dụ ảnh 2560×1920), nên rất có thể nặng, nhưng chưa đo.",
      "how": "Chạy PageSpeed Insights (Site Kit đã cài, có thể đo từ đó), hoặc đo bằng Chrome DevTools (mô phỏng điện thoại) như đã làm cho Mộc Chất.",
      "verify": "Có số LCP và CLS cho trang chủ và một trang sản phẩm.",
      "who": "SEO, lập trình web",
      "src": "Chưa đo"
    }
  ];

  var host = document.getElementById("tasks");
  var n = 0;
  var html = "";
  GROUPS.forEach(function (g) {
    var items = TASKS.filter(function (t) {
      return t.g === g.k;
    });
    html +=
      '<div class="grp"><div class="grp-h"><h3><span class="pri ' +
      g.k +
      '">' +
      g.label +
      "</span>" +
      items.length +
      " việc</h3><span>" +
      g.hint +
      "</span></div>";
    items.forEach(function (t) {
      n += 1;
      var tag = t.tag
        ? '<span class="st ' + t.tag[0] + '">' + t.tag[1] + "</span>"
        : "";
      html +=
        '<article class="task"><div class="no">' +
        n +
        "</div><div>" +
        "<h4>" +
        t.t +
        tag +
        '</h4><p class="why">' +
        t.why +
        "</p>" +
        "<dl><dt>Cách làm</dt><dd>" +
        t.how +
        "</dd><dt>Kiểm tra</dt><dd>" +
        t.verify +
        "</dd></dl></div>" +
        '<div class="side"><div><b>Người làm</b>' +
        t.who +
        "</div><div><b>Nguồn</b>" +
        t.src +
        "</div></div></article>";
    });
    html += "</div>";
  });
  host.innerHTML = html;
  host.style.display = "flex";
  host.style.flexDirection = "column";
  host.style.gap = "24px";
})();
