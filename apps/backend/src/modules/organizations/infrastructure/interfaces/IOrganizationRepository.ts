import { NewOrganizations, Organization } from "../../../../database/schema/organizations.schema";

export interface IOrganizationRepository {
    create(data: NewOrganizations): Promise<Organization>,
    findById(orgId: string): Promise<Organization | undefined>,
    findBySlug(orgSlug: string): Promise<Organization | undefined>,
    findAllByUserId(userId: string): Promise<Organization[]>,
    update(orgId: string, dto: Partial<NewOrganizations>): Promise<Organization>,
    softDelete(orgId: string): Promise<void>
}