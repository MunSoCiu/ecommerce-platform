-- =====================================================
-- DATABASE INIT FOR ECOMMERCE PLATFORM (FIXED VERSION)
-- Author: MC Store – Optimized by AI
-- =====================================================

CREATE DATABASE IF NOT EXISTS ecommerce_platform
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ecommerce_platform;

SET FOREIGN_KEY_CHECKS = 0;

-- ========================
-- USERS TABLE
-- ========================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO users (username, email, password, role)
VALUES
('admin', 'admin@mcstore.com', '123456', 'admin'),
('manh', 'manh@gmail.com', '123456', 'user'),
('nghia', 'nghia@gmail.com', '123456', 'user'),
('khoa', 'khoa@gmail.com', '123456', 'user'),
('tuan', 'tuan@gmail.com', '123456', 'user');


-- ========================
-- CATEGORIES
-- ========================
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO categories (name)
VALUES
('Áo thun'), ('Áo sơ mi'), ('Quần jean'), ('Quần tây'),
('Hoodie'), ('Áo khoác'), ('Giày thể thao'), ('Phụ kiện');


-- ========================
-- PRODUCTS
-- ========================
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  thumbnail VARCHAR(255),
  price DECIMAL(10,2) NOT NULL,
  discount DECIMAL(5,2) DEFAULT 0,
  stock INT DEFAULT 0,
  category_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO products (title, description, price, stock, category_id)
VALUES
('Áo thun basic nam', 'Áo thun cotton form rộng, thoáng mát.', 199000, 50, 1),
('Áo thun oversize', 'Áo thun vải dày, mềm mịn, phù hợp mặc hằng ngày.', 239000, 32, 1),
('Áo sơ mi trắng tay dài', 'Sơ mi công sở cao cấp, form slimfit.', 299000, 28, 2),
('Áo sơ mi caro đỏ', 'Phong cách đường phố trẻ trung.', 259000, 20, 2),

('Quần jean xanh đậm', 'Jean skinny co giãn tốt.', 399000, 40, 3),
('Quần jean rách gối', 'Thời trang đường phố năng động.', 429000, 18, 3),
('Quần tây đen form slim', 'Trang trọng, lịch sự cho dân văn phòng.', 359000, 25, 4),

('Hoodie basic xám', 'Hoodie thoải mái, thích hợp mùa đông.', 499000, 34, 5),
('Hoodie đen unisex', 'Form rộng trẻ trung, phù hợp nam nữ.', 489000, 44, 5),

('Áo khoác bomber xanh', 'Bomber chống gió cao cấp.', 599000, 29, 6),
('Áo khoác jean xanh', 'Denim chất liệu dày, bền.', 559000, 22, 6),

('Giày thể thao trắng', 'Sneaker thể thao thời trang.', 699000, 35, 7),
('Giày chạy bộ nam', 'Thiết kế nhẹ nhàng và thoáng khí.', 799000, 20, 7),

('Mũ len đen', 'Phụ kiện mùa đông ấm áp.', 99000, 50, 8),
('Thắt lưng da bò', 'Thắt lưng da bò cao cấp.', 159000, 33, 8),

('Áo thun cổ tròn', 'Cotton 100% thoáng mát.', 189000, 38, 1),
('Quần short kaki', 'Short kaki nam cao cấp.', 249000, 18, 3),
('Hoodie zip đen', 'Hoodie khóa kéo tiện lợi.', 529000, 25, 5),
('Áo khoác thể thao', 'Áo khoác thời trang nam phong cách.', 489000, 20, 6),
('Giày sneaker đen', 'Phong cách tối giản, dễ phối đồ.', 720000, 40, 7);



-- ========================
-- CARTS
-- ========================
CREATE TABLE IF NOT EXISTS carts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO carts (user_id) VALUES (1), (2), (3), (4), (5);


-- ========================
-- CART ITEMS
-- ========================
CREATE TABLE IF NOT EXISTS cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cart_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


INSERT INTO cart_items (cart_id, product_id, quantity)
VALUES
(1, 1, 2),
(1, 5, 1),
(2, 3, 1),
(2, 7, 2),
(3, 8, 1),
(3, 10, 1),
(4, 12, 2),
(5, 14, 3);


-- ========================
-- ORDERS
-- ========================
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2) DEFAULT 0,
  status ENUM('pending','paid','shipping','completed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO orders (user_id, total, status)
VALUES
(1, 598000, 'completed'),
(2, 299000, 'paid'),
(3, 429000, 'shipping'),
(4, 999000, 'pending'),
(5, 159000, 'cancelled');

-- ========================
-- ORDER ITEMS
-- ========================
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  quantity INT DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


INSERT INTO order_items (order_id, product_id, price, quantity)
VALUES
(1, 1, 199000, 2),
(1, 3, 299000, 1),

(2, 3, 299000, 1),

(3, 6, 429000, 1),

(4, 12, 699000, 1),
(4, 15, 159000, 2),

(5, 15, 159000, 1);

-- ========================
-- POSTS (BLOG)
-- ========================
CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  thumbnail VARCHAR(255),
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO posts (title, content, thumbnail, user_id)
VALUES
('Cách phối đồ đơn giản cho nam', 'Hướng dẫn phối đồ tối giản nhưng vẫn đẹp mắt.', NULL, 1),
('Top 5 hoodie bán chạy nhất', 'Danh sách các mẫu hoodie được yêu thích.', NULL, 1),
('Phong cách tối giản cho dân văn phòng', 'Gợi ý phong cách thanh lịch và nhã nhặn.', NULL, 2);

-- ========================
-- COMMENTS
-- ========================
CREATE TABLE IF NOT EXISTS comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  post_id INT,
  user_id INT,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO comments (post_id, user_id, content)
VALUES
(1, 2, 'Bài viết rất hay!'),
(1, 3, 'Cảm ơn vì chia sẻ hữu ích.'),
(2, 4, 'Mẫu hoodie này đẹp.'),
(3, 5, 'Phong cách này hợp với mình!');


-- ========================
-- QUOTES
-- ========================
CREATE TABLE IF NOT EXISTS quotes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  text VARCHAR(255) NOT NULL,
  author VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO quotes (text, author)
VALUES
('Sống chậm lại để cảm nhận cuộc sống.', 'MC Store'),
('Thời trang là bản sắc của bạn.', 'MC Store'),
('Đừng ngại thay đổi phong cách.', 'MC Store'),
('Bạn là duy nhất.', 'MC Store'),
('Phong cách tạo nên con người.', 'MC Store');


-- ========================
-- TODOS
-- ========================
CREATE TABLE IF NOT EXISTS todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255),
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO todos (user_id, title, completed)
VALUES
(1, 'Kiểm tra đơn hàng mới', FALSE),
(1, 'Cập nhật kho hàng', FALSE),
(2, 'Xem gợi ý sản phẩm mới', TRUE),
(3, 'Thêm địa chỉ giao hàng', FALSE);


-- ========================
-- NOTIFICATIONS
-- ========================
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255),
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO notifications (user_id, title, message)
VALUES
(1, 'Đơn hàng mới', 'Bạn vừa có một đơn hàng mới!'),
(2, 'Cập nhật sản phẩm', 'Sản phẩm mới đã được thêm vào hệ thống.'),
(3, 'Giảm giá đặc biệt', 'Sản phẩm hiện đang giảm giá!'),
(4, 'Bảo trì hệ thống', 'Hệ thống sẽ bảo trì lúc 23h tối nay.'),
(5, 'Cập nhật tài khoản', 'Thông tin tài khoản của bạn đã cập nhật thành công.');

SET FOREIGN_KEY_CHECKS = 1;
