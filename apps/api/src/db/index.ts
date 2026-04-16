import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const connectionString = "mysql://root:123456@localhost:3306/doc-flow";

// 创建 MySQL 连接池
const poolConnection = mysql.createPool(connectionString);

// 初始化 Drizzle
export const db = drizzle(poolConnection, { schema, mode: "default" });