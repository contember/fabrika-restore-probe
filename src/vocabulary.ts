// A probe of point-in-time restore: notes in a project, each may carry one file, and a note can be deleted.

import { defineVocabulary } from '@fabrika/app/contract'

export const vocabulary = defineVocabulary({
	app: 'restore-probe',
	dimensions: {
		project: {},
		note: { in: 'project' },
	},
	actions: {
		'probe.read': 'Read notes and their files',
		'probe.write': 'Write notes and attach files',
		'probe.delete': 'Delete notes',
	},
	roles: {
		editor: { grants: ['probe.read', 'probe.write', 'probe.delete'] },
	},
})
