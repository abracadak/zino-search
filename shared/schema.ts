import { pgTable, text, serial, integer, json, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const startups = pgTable("startups", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  stage: text("stage").notNull(),
  businessType: text("business_type").notNull(),
  location: text("location").notNull(),
  fundingNeeds: text("funding_needs").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const dashboards = pgTable("dashboards", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  startupId: integer("startup_id").notNull(),
  zpiScore: integer("zpi_score").default(0),
  zpiData: json("zpi_data").$type<{
    techCapability: number;
    marketPotential: number;
    teamCapability: number;
    funding: number;
    networking: number;
    execution: number;
  }>(),
  fundingSecured: integer("funding_secured").default(0),
  fundingTarget: integer("funding_target").default(0),
  ipCount: integer("ip_count").default(0),
  ipPending: integer("ip_pending").default(0),
  currentStage: text("current_stage").notNull(),
  stageProgress: integer("stage_progress").default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  dashboardId: integer("dashboard_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull(), // 'current', 'upcoming', 'completed'
  priority: text("priority").default('medium'), // 'high', 'medium', 'low'
  progress: integer("progress").default(0),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Government support programs data - Enhanced with detailed fields
export const grants = pgTable("grants", {
  id: serial("id").primaryKey(),
  grantId: text("grant_id").notNull().unique(),
  name: text("name").notNull(),
  ministry: text("ministry").notNull(),
  department: text("department"),
  agency: text("agency"), // 전담기관
  category: text("category").notNull(),
  targetAudience: text("target_audience").notNull(),
  summary: text("summary"),
  supportDetails: text("support_details").array(),
  supportContent: text("support_content"), // 지원내용 상세
  eligibilityRequirements: text("eligibility_requirements"), // 지원대상 상세
  budget: integer("budget"), // in won (million)
  budgetText: text("budget_text"), // 예산 텍스트 (예: "1,303.60")
  announcementDate: text("announcement_date"),
  applicationStart: text("application_start"),
  applicationEnd: text("application_end"),
  applicationPeriod: text("application_period"), // 신청기간 (예: "'24.1월")
  region: text("region").default("전국"),
  keywords: text("keywords").array(),
  fields: text("fields").array(),
  startupStage: text("startup_stage"), // 창업단계
  agencyType: text("agency_type"), // 주관기관 (중앙정부/지방자치단체/민간기관)
  businessField: text("business_field"), // 사업분야 (기술개발/사업화지원/글로벌진출/사회적가치/특화분야/기타)
  supportType: text("support_type"), // 지원유형 (사업화, R&D, 인프라 등)
  applicationUrl: text("application_url"), // 신청 URL
  contactInfo: text("contact_info"), // 문의처
  relatedPrograms: text("related_programs").array(), // 연관 프로그램
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const recommendations = pgTable("recommendations", {
  id: serial("id").primaryKey(),
  dashboardId: integer("dashboard_id").notNull(),
  type: text("type").notNull(), // 'ZINO Match', 'ZINO Plan', 'funding', 'networking', 'legal', etc.
  title: text("title").notNull(),
  description: text("description").notNull(),
  grantId: text("grant_id"), // reference to grants table for ZINO Match recommendations
  reason: text("reason"), // explainable AI reasoning
  matchPercentage: integer("match_percentage"), // for ZINO Match recommendations
  actionUrl: text("action_url"),
  priority: text("priority").default('medium'),
  isRead: integer("is_read").default(0), // 0 = false, 1 = true
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertStartupSchema = createInsertSchema(startups).omit({
  id: true,
  createdAt: true,
});

export const insertDashboardSchema = createInsertSchema(dashboards).omit({
  id: true,
  updatedAt: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
});

export const insertGrantSchema = createInsertSchema(grants).omit({
  id: true,
  createdAt: true,
});

export const insertRecommendationSchema = createInsertSchema(recommendations).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Startup = typeof startups.$inferSelect;
export type InsertStartup = z.infer<typeof insertStartupSchema>;

export type Dashboard = typeof dashboards.$inferSelect;
export type InsertDashboard = z.infer<typeof insertDashboardSchema>;

export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;

export type Grant = typeof grants.$inferSelect;
export type InsertGrant = z.infer<typeof insertGrantSchema>;

export type Recommendation = typeof recommendations.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;