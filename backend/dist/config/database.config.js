"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const config_1 = require("@nestjs/config");
exports.databaseConfig = (0, config_1.registerAs)("database", () => ({
    type: "mysql",
    host: process.env.DB_HOST || "ecommerce_mysql",
    port: parseInt(process.env.DB_PORT || "3306", 10),
    username: process.env.DB_USER || "ecommerce_user",
    password: process.env.DB_PASSWORD || "123456",
    database: process.env.DB_NAME || "ecommerce_platform",
    autoLoadEntities: true,
    synchronize: process.env.NODE_ENV === "development",
    logging: process.env.NODE_ENV === "development",
    charset: "utf8mb4_unicode_ci",
    timezone: "Z",
    extra: {
        connectionLimit: 20,
    },
}));
//# sourceMappingURL=database.config.js.map