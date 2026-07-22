import { getCollection, type CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;

export async function getSortedProjects(): Promise<ProjectEntry[]> {
	const projects = await getCollection("projects");
	return projects.sort((a, b) => {
		if (a.data.order !== b.data.order) {
			return b.data.order - a.data.order;
		}
		return a.data.title.localeCompare(b.data.title);
	});
}

export async function getLatestProjects(limit?: number): Promise<ProjectEntry[]> {
	const projects = await getSortedProjects();
	return limit ? projects.slice(0, limit) : projects;
}
