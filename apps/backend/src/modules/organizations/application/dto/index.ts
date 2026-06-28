// application/dto/index.ts

export interface CreateOrganizationDTO {
    name:         string;
    slug:         string;
    description?: string;
    logoUrl?:     string;
}

export interface UpdateOrganizationDTO {
    name?:        string;
    description?: string;
    logoUrl?:     string;
}

export interface OrganizationResult {
    id:          string;
    name:        string;
    slug:        string;
    logoUrl:     string | null;
    description: string | null;
    ownerId:     string;
    createdAt:   Date;
}

export interface OrganizationWithRoleResult extends OrganizationResult {
    role: string;
}