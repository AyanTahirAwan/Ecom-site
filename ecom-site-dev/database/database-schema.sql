USE `ecom_site_dev_db`;

-- DONT MODIFY THIS MIGRATION
-- it is used by Xest local development pipeline
DROP TABLE IF EXISTS `migrations`;
CREATE TABLE `migrations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `run_on` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=0 DEFAULT CHARSET = utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `migrations` (
  name,
  run_on
) VALUES (
  "/20211107064324-database-schema",
  "20211107064324"
);

-- YOU CAN MODIFY BELOW THIS LINE
DROP TABLE IF EXISTS users;
CREATE TABLE users(
  id binary(16) PRIMARY KEY ,
  role ENUM('ADMIN','BUYER', 'SELLER') NOT NULL,
  status ENUM('ACTIVE','DEACTIVATED') NOT NULL,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL ,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE utf8mb4_unicode_ci;

	CREATE INDEX idx_email ON users(email);



DROP TABLE IF EXISTS products;
CREATE TABLE products(
  id binary(16) PRIMARY KEY ,
  product_name VARCHAR(50) NOT NULL,
  status ENUM ('IN_STOCK','OUT_OF_STOCK','PULLED'),
  base_price DECIMAL(10,2) NOT NULL,
  description VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE utf8mb4_unicode_ci;

	CREATE INDEX idx_product_name ON products(product_name);

DROP TABLE IF EXISTS tags;
CREATE TABLE tags(
  id binary(16) PRIMARY KEY,
  tag_name VARCHAR(256) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE utf8mb4_unicode_ci;


DROP TABLE IF EXISTS product_tags;
CREATE TABLE product_tags(
  PRIMARY KEY(product_id, tag_id),
  tag_id BINARY(16) NOT NULL,
  product_id BINARY(16) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (tag_id) REFERENCES tags(id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE utf8mb4_unicode_ci;
	CREATE INDEX idx_tag_id ON product_tags(tag_id);
DROP TABLE IF EXISTS warehouses;
CREATE TABLE warehouses(
	id binary(16) PRIMARY KEY NOT NULL,
    name VARCHAR(256) UNIQUE,
	location VARCHAR(256),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

DROP TABLE IF EXISTS inventory;
CREATE TABLE inventory(
	id binary(16) PRIMARY KEY NOT NULL,
	product_id BINARY(16) NOT NULL ,
    warehouse_id BINARY(16) NOT NULL ,
    UNIQUE(product_id, warehouse_id),
    amount INT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE RESTRICT,
	FOREIGN KEY(warehouse_id) REFERENCES warehouses(id) ON DELETE RESTRICT
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

DROP TABLE IF EXISTS carts;
CREATE TABLE carts(
	id binary(16) PRIMARY KEY NOT NULL,
    user_id BINARY(16) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;


DROP TABLE IF EXISTS orders;
CREATE TABLE orders(
	id binary(16) PRIMARY KEY,
    status ENUM ('PENDING','CONFIRMED','CANCELLED') NOT NULL DEFAULT 'PENDING',
    total DECIMAL(10,2) NOT NULL,
    user_id BINARY(16) NOT NULL,
    cart_id BINARY(16) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE RESTRICT
    )ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;



DROP TABLE IF EXISTS carts_item;
CREATE TABLE carts_item(
	id binary(16) PRIMARY KEY NOT NULL,
    quantity INT NOT NULL,
    product_id BINARY(16) NOT NULL,
    cart_id BINARY(16) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

DROP TABLE IF EXISTS order_items;
CREATE TABLE order_items(
	id binary(16) PRIMARY KEY,
    price_at_purchase DECIMAL(10,2) NOT NULL, 
    quantity INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    cancelled_at DATETIME NULL,
    order_id binary(16) NOT NULL,
    product_id binary(16) NOT NULL,
	FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT

)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

DROP TABLE IF EXISTS promotions;
CREATE TABLE promotions(
	id binary(16) PRIMARY KEY,
	product_id binary(16) NOT NULL,
    sale_percent INT,
    starts_at DATE,
    ends_at DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;


DROP TABLE IF EXISTS refresh_tokens;
CREATE TABLE refresh_tokens(
	id binary(16) PRIMARY KEY,
    user_id binary(16) NOT NULL,
	token_hash VARCHAR(64) UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    revoked BOOL NOT NULL DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;
	CREATE INDEX idx_token_hash ON refresh_tokens(token_hash);
    CREATE INDEX idx_user_expires ON refresh_tokens(user_id, expires_at);

DROP TABLE IF EXISTS password_recovery_requests;
CREATE TABLE password_recovery_requests(
	password_recovery_request_id int AUTO_INCREMENT PRIMARY KEY,
	user_id BINARY(16) NOT NULL,
	shortcode VARCHAR(40) NOT NULL UNIQUE,
	recovered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
	expiry_date TIMESTAMP NOT NULL,
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;
