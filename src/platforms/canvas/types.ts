// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Instructure, Inc

/**
 * Extracted from Canvas' OpenAPI data, stripped of comments and fields converted to being non-optional
 */

export interface Term {
	id: number;
	name: string;
	start_at: string;
	end_at: string;
}
export interface CourseProgress {
	requirement_count: number;
	requirement_completed_count: number;
	next_requirement_url: string;
	completed_at: string;
}

export interface Course {
	id: number;
	sis_course_id: string;
	uuid: string;
	integration_id: string;
	sis_import_id: number;
	name: string;
	course_code: string;
	original_name: string;
	workflow_state: 'unpublished' | 'available' | 'completed' | 'deleted';
	account_id: number;
	root_account_id: number;
	enrollment_term_id: number;
	grading_periods: GradingPeriod[];
	grading_standard_id: number;
	grade_passback_setting: string;
	created_at: string;
	start_at: string;
	end_at: string;
	locale: string;
	enrollments: Enrollment[];
	total_students: number;
	calendar: CalendarLink;
	default_view: 'feed' | 'wiki' | 'modules' | 'syllabus' | 'assignments';
	syllabus_body: string;
	needs_grading_count: number;
	term: Term;
	course_progress: CourseProgress;
	apply_assignment_group_weights: boolean;
	permissions: Record<string, never>;
	is_public: boolean;
	is_public_to_auth_users: boolean;
	public_syllabus: boolean;
	public_syllabus_to_auth: boolean;
	public_description: string;
	storage_quota_mb: number;
	storage_quota_used_mb: number;
	hide_final_grades: boolean;
	license: string;
	allow_student_assignment_edits: boolean;
	allow_wiki_comments: boolean;
	allow_student_forum_attachments: boolean;
	open_enrollment: boolean;
	self_enrollment: boolean;
	restrict_enrollments_to_course_dates: boolean;
	course_format: string;
	access_restricted_by_date: boolean;
	time_zone: string;
	template: boolean;
}

export interface CalendarLink {
	ics: string;
}

export interface GradingSchemeEntry {
	name: string;
	value: number;
	calculated_value: number;
}

export interface GradingStandard {
	title: string;
	id: number;
	context_type: string;
	context_id: number;
	points_based: boolean;
	scaling_factor: number;
	grading_scheme: GradingSchemeEntry[];
}

export interface SubmissionVersion {
	assignment_id: number;
	assignment_name: string;
	body: string;
	current_grade: string;
	current_graded_at: string;
	current_grader: string;
	grade_matches_current_submission: boolean;
	graded_at: string;
	grader: string;
	grader_id: number;
	id: number;
	new_grade: string;
	new_graded_at: string;
	new_grader: string;
	previous_grade: string;
	previous_graded_at: string;
	previous_grader: string;
	score: number;
	user_name: string;
	submission_type: string;
	url: string;
	user_id: number;
	workflow_state: string;
}

export interface SubmissionHistory {
	submission_id: number;
	versions: SubmissionVersion[];
}

export interface GradingPeriod {
	id: number;
	title: string;
	start_date: string;
	end_date: string;
	close_date: string;
	weight: number;
	is_closed: boolean;
}

export interface ModuleItem {
	id: number;
	duration: number;
	course_pace_id: number;
	root_account_id: number;
	module_item_id: number;
	assignment_title: string;
	points_possible: number;
	assignment_link: string;
	position: number;
	module_item_type: string;
	published: boolean;

	title: string;
	type: 'File' | 'Page' | 'Discussion' | 'Assignment' | 'Quiz' | 'SubHeader' | 'ExternalUrl' | 'ExternalTool';
	module_id: number;
	/** Nesting level, from 0 */
	indent: number;
	/** The ID of the file, assignment, or other content, except for pages */
	content_id?: number;
	page_url?: string;
	external_url?: string;
	html_url?: string;
	completion_requirement?: CompletionRequirement;
	/** Only included with `include[]=content_details` */
	content_details?: ModuleItemContentDetails;
}

export interface CompletionRequirement {
	type: 'must_view' | 'must_submit' | 'must_contribute' | 'min_score' | 'min_percentage' | 'must_mark_done';
	min_score?: number;
	min_percentage?: number;
	/** Only for students */
	completed?: boolean;
}

export interface ModuleItemContentDetails {
	points_possible?: number;
	due_at?: string | null;
	unlock_at?: string | null;
	lock_at?: string | null;
	locked_for_user?: boolean;
	lock_explanation?: string;
}

export interface Module {
	id: number;
	name: string;
	position: number;
	items?: ModuleItem[];
	context_id: number;
	context_type: string;
	unlock_at?: string | null;
	require_sequential_progress?: boolean;
	prerequisite_module_ids?: number[];
	/** Only for students */
	state?: 'locked' | 'unlocked' | 'started' | 'completed';
	completed_at?: string | null;

	items_url: string;
}

export interface Page {
	url: string;
	title: string;
	/** HTML, null when the page is empty */
	body: string | null;
	locked_for_user?: boolean;
	lock_explanation?: string;
}

export interface Grade {
	grade: number;
	total: number;
	possible: number;
	dropped: Record<string, never>[];
}

export interface Enrollment {
	id: number;
	course_id: number;
	sis_course_id: string;
	course_integration_id: string;
	course_section_id: number;
	section_integration_id: string;
	sis_account_id: string;
	sis_section_id: string;
	sis_user_id: string;
	enrollment_state: string;
	limit_privileges_to_course_section: boolean;
	sis_import_id: number;
	root_account_id: number;
	type: string;
	user_id: number;
	associated_user_id: number;
	role: string;
	role_id: number;
	created_at: string;
	updated_at: string;
	start_at: string;
	end_at: string;
	last_activity_at: string;
	last_attended_at: string;
	total_activity_time: number;
	html_url: string;
	grades: Grade;
	user: User;
	override_grade: string;
	override_score: number;
	unposted_current_grade: string;
	unposted_final_grade: string;
	unposted_current_score: string;
	unposted_final_score: string;
	has_grading_periods: boolean;
	totals_for_all_grading_periods_option: boolean;
	current_grading_period_title: string;
	current_grading_period_id: number;
	current_period_override_grade: string;
	current_period_override_score: number;
	current_period_unposted_current_score: number;
	current_period_unposted_final_score: number;
	current_period_unposted_current_grade: string;
	current_period_unposted_final_grade: string;
}

export interface AssignmentGroupGrade {
	id: number;
	global_id: number;
	score: number;
	possible: number;
	weight: number;
	grade: number;
	dropped: Record<string, never>[];
}
export interface GradeGroup {
	submission_id: AssignmentGroupGrade;
}
export interface Grades {
	current: Grade;
	current_groups: GradeGroup;
	final: Grade;
	final_groups: GradeGroup;
}

export interface User {
	id: number;
	name: string;
	sortable_name: string;
	last_name: string;
	first_name: string;
	short_name: string;
	sis_user_id: string;
	sis_import_id: number;
	integration_id: string;
	login_id: string;
	avatar_url: string;
	avatar_state: string;
	enrollments: Enrollment[];
	email: string;
	locale: string;
	last_login: string;
	time_zone: string;
	bio: string;
	pronouns: string;
}

export interface Submission {
	id: number;
	student_entered_score: string;
	score: number | null;
	grade: string | null;
	excused: boolean;
	workflow_state: 'submitted' | 'unsubmitted' | 'graded' | 'pending_review';
	submitted_at: string | null;
	attempt: number | null;
	late: boolean;
	missing: boolean;
}

export interface AssignmentDate {
	id: number;
	base: boolean;
	title: string;
	due_at: string;
	unlock_at: string;
	lock_at: string;
}

export interface NeedsGradingCount {
	section_id: string;
	needs_grading_count: number;
}

export interface Assignment {
	id: number;
	name: string;
	description: string;
	created_at: string;
	updated_at: string;
	due_at: string;
	lock_at: string;
	unlock_at: string;
	has_overrides: boolean;
	all_dates: AssignmentDate[];
	course_id: number;
	html_url: string;
	submissions_download_url: string;
	assignment_group_id: number;
	due_date_required: boolean;
	allowed_extensions: string[];
	max_name_length: number;
	turnitin_enabled: boolean;
	vericite_enabled: boolean;
	turnitin_settings: unknown;
	grade_group_students_individually: boolean;
	external_tool_tag_attributes?: { url: string; new_tab: boolean };
	peer_reviews: boolean;
	automatic_peer_reviews: boolean;
	peer_review_count: number;
	peer_reviews_assign_at: string;
	intra_group_peer_reviews: boolean;
	group_category_id: number;
	needs_grading_count: number;
	needs_grading_count_by_section: NeedsGradingCount[];
	position: number;
	post_to_sis: boolean;
	integration_id: string;
	integration_data: Record<string, never>;
	points_possible: number;
	submission_types: (
		| 'discussion_topic'
		| 'online_quiz'
		| 'on_paper'
		| 'not_graded'
		| 'none'
		| 'external_tool'
		| 'online_text_entry'
		| 'online_url'
		| 'online_upload'
		| 'media_recording'
		| 'student_annotation'
	)[];
	has_submitted_submissions: boolean;
	grading_type: 'pass_fail' | 'percent' | 'letter_grade' | 'gpa_scale' | 'points' | 'not_graded';
	grading_standard_id: number;
	published: boolean;
	unpublishable: boolean;
	only_visible_to_overrides: boolean;
	locked_for_user: boolean;
	lock_info: LockInfo;
	lock_explanation: string;
	quiz_id: number;
	anonymous_submissions: boolean;
	discussion_topic?: DiscussionTopic;
	freeze_on_copy: boolean;
	frozen: boolean;
	frozen_attributes: string[];
	submission: Submission;
	use_rubric_for_grading: boolean;
	rubric_settings: Record<string, never>;
	rubric: unknown[];
	assignment_visibility: number[];
	overrides: AssignmentOverride[];
	omit_from_final_grade: boolean;
	hide_in_gradebook: boolean;
	moderated_grading: boolean;
	grader_count: number;
	final_grader_id: number;
	grader_comments_visible_to_graders: boolean;
	graders_anonymous_to_graders: boolean;
	grader_names_visible_to_final_grader: boolean;
	anonymous_grading: boolean;
	allowed_attempts: number;
	post_manually: boolean;
	score_statistics: ScoreStatistic;
	can_submit: boolean;
	ab_guid: string[];
	annotatable_attachment_id: number;
	anonymize_students: boolean;
	require_lockdown_browser: boolean;
	important_dates: boolean;
	muted: boolean;
	anonymous_peer_reviews: boolean;
	anonymous_instructor_annotations: boolean;
	graded_submissions_exist: boolean;
	is_quiz_assignment: boolean;
	in_closed_grading_period: boolean;
	can_duplicate: boolean;
	original_course_id: number;
	original_assignment_id: number;
	original_lti_resource_link_id: number;
	original_assignment_name: string;
	original_quiz_id: number;
	workflow_state: string;
}

export interface ScoreStatistic {
	min: number;
	max: number;
	mean: number;
	upper_q: number;
	median: number;
	lower_q: number;
}

export interface GradingRules {
	drop_lowest: number;
	drop_highest: number;
	never_drop: number[];
}
export interface AssignmentGroup {
	id: number;
	name: string;
	position: number;
	group_weight: number;
	sis_source_id: string;
	integration_data: Record<string, never>;
	assignments: number[];
	rules: GradingRules;
}
export interface AssignmentOverride {
	id: number;
	assignment_id: number;
	quiz_id: number;
	context_module_id: number;
	discussion_topic_id: number;
	wiki_page_id: number;
	attachment_id: number;
	student_ids: number[];
	group_id: number;
	course_section_id: number;
	title: string;
	due_at: string;
	all_day: boolean;
	all_day_date: string;
	unlock_at: string;
	lock_at: string;
}

export interface FileAttachment {
	id: number;
	display_name: string;
	filename: string;
	'content-type': string;
	url: string;
	size: number;
}

export interface DiscussionTopic {
	id: number;
	title: string;
	message: string;
	html_url: string;
	posted_at: string;
	last_reply_at: string | null;
	require_initial_post: boolean | null;
	user_can_see_posts: boolean;
	discussion_subentry_count: number;
	read_state: 'read' | 'unread';
	unread_count: number;
	subscribed: boolean;
	assignment_id: number | null;
	delayed_post_at: string | null;
	published: boolean;
	lock_at: string | null;
	locked: boolean;
	pinned: boolean;
	locked_for_user: boolean;
	lock_explanation: string;
	user_name: string;
	discussion_type: 'side_comment' | 'threaded' | 'not_threaded';
	group_category_id: number | null;
	group_topic_children?: { id: number; group_id: number }[];
	attachments: FileAttachment[];
	allow_rating: boolean;
	only_graders_can_rate: boolean;
	sort_by_rating: boolean;
	permissions: { attach: boolean; update: boolean; reply: boolean; delete: boolean };
}

export interface DiscussionEntry {
	id: number;
	user_id: number;
	editor_id: number | null;
	user_name: string;
	message: string;
	read_state: 'read' | 'unread';
	forced_read_state: boolean;
	created_at: string;
	updated_at: string;
	attachment: FileAttachment | null;
	recent_replies?: DiscussionEntry[];
	has_more_replies?: boolean;
	parent_id: number | null;
	rating_count: number | null;
	rating_sum: number | null;
}

export interface DiscussionParticipant {
	id: number;
	display_name: string;
	avatar_image_url: string;
	html_url: string;
	pronouns: string | null;
}

export interface DiscussionViewEntry {
	id: number;
	user_id: number;
	parent_id: number | null;
	created_at: string;
	updated_at: string;
	message?: string;
	deleted?: boolean;
	rating_count: number | null;
	rating_sum: number | null;
	attachment?: FileAttachment;
	replies?: DiscussionViewEntry[];
}

export interface DiscussionView {
	unread_entries: number[];
	forced_entries: number[];
	entry_ratings: Record<string, number>;
	participants: DiscussionParticipant[];
	view: DiscussionViewEntry[];
	new_entries: DiscussionViewEntry[];
}
