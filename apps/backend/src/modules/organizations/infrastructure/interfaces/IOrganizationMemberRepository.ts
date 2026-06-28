import { NewOrganizationMember, OrganizationMember, OrganizationRole } from "../../../../database/schema/organizations.schema";

export interface IOrganizationMemberRepository {
    addMember(data: NewOrganizationMember): Promise<OrganizationMember>,
    findMember(orgId: string, userId: string): Promise<OrganizationMember | undefined>,
    findAllByOrganizationId(orgId: string): Promise<OrganizationMember[]>,
    updateRole(organizationId: string, userId: string, role: OrganizationRole): Promise<OrganizationMember>,
    removeMember(orgId: string, userId: string): Promise<void>,
}