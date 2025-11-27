import {
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
  Phone,
  Clock,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-14 px-6 border-t border-gray-800">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* ----------- GIỚI THIỆU ----------- */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold tracking-wide text-white">
            GIỚI THIỆU
          </h3>

          <p className="text-sm leading-relaxed">
            MC Store – Chuỗi phân phối thời trang nam hiện đại, trẻ trung và hợp
            xu hướng.
          </p>

          <div className="flex items-center gap-2 text-sm">
            <Phone size={16} /> <span>0287 100 6789</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Mail size={16} /> <span>support@mcstore.com</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Clock size={16} /> <span>08:30 – 22:00</span>
          </div>

          <p className="text-xs text-gray-500 pt-2">
            Nhân viên tư vấn phản hồi tin nhắn đến 24:00 (mỗi ngày)
          </p>
        </div>

        {/* ----------- CHÍNH SÁCH ----------- */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold tracking-wide text-white">
            CHÍNH SÁCH
          </h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Hướng dẫn đặt hàng
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Chính sách bảo hành
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Chính sách đổi trả
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Chính sách giao hàng
            </li>
          </ul>
        </div>

        {/* ----------- ĐỊA CHỈ CỬA HÀNG ----------- */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold tracking-wide text-white">
            ĐỊA CHỈ CỬA HÀNG (23 CH)
          </h3>

          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1" />
              <p>
                <strong>Hồ Chí Minh (12 CH)</strong>
                <br /> 401 Phan Xích Long, Phường Đức Nhuận, TP.HCM
              </p>
            </div>

            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1" />
              <p>
                <strong>Hà Nội (2 CH)</strong>
                <br /> 26 Phố Lê Đại Hành, Hai Bà Trưng
              </p>
            </div>

            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1" />
              <p>
                <strong>Cần Thơ (2 CH)</strong>
                <br /> 35 Trần Phú, Ninh Kiều
              </p>
            </div>

            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1" />
              <p>
                <strong>Đà Nẵng (2 CH)</strong>
                <br /> 332 Lê Duẩn, Thanh Khê
              </p>
            </div>
          </div>

          <a
            href="#"
            className="text-cyan-400 hover:text-white text-sm underline underline-offset-4"
          >
            Xem tất cả cửa hàng
          </a>
        </div>

        {/* ----------- MẠNG XÃ HỘI + THANH TOÁN ----------- */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold tracking-wide text-white">
            KẾT NỐI VỚI CHÚNG TÔI
          </h3>

          <div className="flex items-center gap-4 text-gray-300">
            <a href="#" className="hover:text-cyan-400 transition">
              <Facebook size={22} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <Youtube size={22} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <Instagram size={22} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <MessageCircle size={22} />
            </a>
          </div>

          <h4 className="text-lg font-semibold text-white pt-4">
            PHƯƠNG THỨC THANH TOÁN
          </h4>

          <div className="flex gap-3 items-center opacity-80">
            <span className="text-white font-bold text-sm">MOMO</span>
            <span className="text-white font-bold text-sm">VNPAY</span>
            <span className="text-white font-bold text-sm">COD</span>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-gray-500 text-xs mt-10">
        © 2025 MC Store — All Rights Reserved
      </div>
    </footer>
  );
}
