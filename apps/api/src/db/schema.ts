import { mysqlTable, varchar, text, timestamp, json } from "drizzle-orm/mysql-core";

// 1. 用户表
export const users = mysqlTable("users", {
  // MySQL 使用 varchar(36) 配合 $defaultFn 生成 UUID
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 2. 文档表 (无限极目录树结构)
export const documents = mysqlTable("documents", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  title: varchar("title", { length: 255 }).notNull().default("无标题文档"),
  
  // 指向父级文档
  parentId: varchar("parent_id", { length: 36 }), 
  
  ownerId: varchar("owner_id", { length: 36 })
    .references(() => users.id)
    .notNull(),
  
  // 核心内容：MySQL 原生支持 json 类型
  content: json("content").$defaultFn(() => ({ type: "doc", content: [] })),
  
  // Yjs 的二进制历史记录，使用长文本或 mediumtext 存储序列化后的 Buffer
  yjsState: text("yjs_state"), 
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});