import type { Project, ProjectPerson } from "@/types";

export function getProjectMembers(project: Project): ProjectPerson[] {
  return [
    project.owner,
    ...project.members.map((member) => member.user).filter((user) => user.id !== project.owner.id),
  ];
}
