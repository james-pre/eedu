import type { Course } from '../../data.js';
import { api, apiAll } from './api.js';
import type * as types from './types.js';

/** The course's modules in order, each with its items */
export async function modules(course: Course): Promise<(types.Module & { items: types.ModuleItem[] })[]> {
	const list = await apiAll<types.Module>(`courses/${course.canvas_id}/modules?include[]=items&include[]=content_details`);
	const results = [];
	for (const module of list) {
		// Canvas leaves out the items of modules with many of them.
		const items = module.items ?? (await apiAll<types.ModuleItem>(module.items_url + '?include[]=content_details'));
		results.push({ ...module, items });
	}
	return results;
}

/** A page by its URL slug */
export function getPage(course: Course, url: string): Promise<types.Page> {
	return api<types.Page>('GET', `courses/${course.canvas_id}/pages/${encodeURIComponent(url)}`);
}
