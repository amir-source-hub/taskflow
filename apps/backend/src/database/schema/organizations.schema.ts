import { pgTable, pgEnum, uuid, varchar, timestamp, text } from "drizzle-orm/pg-core"
import { users } from "./users.schema"


// ─── Organizations ────────────────────────────────────────────────────────────
export const organizations = pgTable("organizations", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", {length: 255}).notNull(),
    slug: varchar("slug", {length: 255}).notNull().unique(),
    logoUrl: varchar("logo_url", {length: 500}),
    description: text("description"),
    ownerId: uuid("owner_id").notNull().references(() => users.id),
    createdAt: timestamp("created_at").notNull().defaultNow(),    
    updatedAt: timestamp("updated_at").notNull().defaultNow(),    
    deletedAt: timestamp("deleted_at").notNull(),    
});

export type Organization = typeof organizations.$inferSelect;
export type NewOrganizations = typeof organizations.$inferInsert;


// ─── Organization Members ─────────────────────────────────────────────────────

// ─── Enum ────────────────────────────────────────────────────────────────────
export const organizationRoleEnum = pgEnum("organization_role", [
    "owner",
    "admin",
    "manager",
    "member",
]);

export type OrganizationRole = typeof organizationRoleEnum.enumValues[number];

// Role hierarchy — higher index = more privilege
export const ROLE_HIERARCHY: Record<OrganizationRole, number> = {
    owner:   4,
    admin:   3,
    manager: 2,
    member:  1,
};

// ─── Permissions ──────────────────────────────────────────────────────────────

export const ROLE_PERMISSIONS = {
    owner: {
        canDeleteOrganization:   true,
        canManageMembers:        true,
        canManageProjects:       true,
        canManageTasks:          true,
        canCreateProjects:       true,
        canAssignTasks:          true,
        canComment:              true,
        canCompleteAssignedTask: true,
    },
    admin: {
        canDeleteOrganization:   false,
        canManageMembers:        true,
        canManageProjects:       true,
        canManageTasks:          true,
        canCreateProjects:       true,
        canAssignTasks:          true,
        canComment:              true,
        canCompleteAssignedTask: true,
    },
    manager: {
        canDeleteOrganization:   false,
        canManageMembers:        false,
        canManageProjects:       true,
        canManageTasks:          true,
        canCreateProjects:       true,
        canAssignTasks:          true,
        canComment:              true,
        canCompleteAssignedTask: true,
    },
    member: {
        canDeleteOrganization:   false,
        canManageMembers:        false,
        canManageProjects:       false,
        canManageTasks:          false,
        canCreateProjects:       false,
        canAssignTasks:          false,
        canComment:              true,
        canCompleteAssignedTask: true,
    },
} as const satisfies Record<OrganizationRole, Record<string, boolean>>;

export type Permission = keyof typeof ROLE_PERMISSIONS.owner;

// Check if a role has a specific permission
export function hasPermission(role: OrganizationRole, permission: Permission): boolean {
    return ROLE_PERMISSIONS[role][permission];
}

// Check if actor outranks target — prevents admin removing another admin, etc.
export function canActOn(actorRole: OrganizationRole, targetRole: OrganizationRole): boolean {
    return ROLE_HIERARCHY[actorRole] > ROLE_HIERARCHY[targetRole];
}

export const organizationMembers = pgTable("organization_members", {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id").notNull().references(() => organizations.id, {onDelete: "cascade"}),
    userId: uuid("user_id").notNull().references(() => users.id, {onDelete: "cascade"}),
    role: organizationRoleEnum("role").notNull().default("member"),
    invitedBy: uuid("invited_by").references(() => users.id),
    joinedAt: timestamp("joined_at").notNull().defaultNow()
});

export type OrganizationMember    = typeof organizationMembers.$inferSelect;
export type NewOrganizationMember = typeof organizationMembers.$inferInsert;