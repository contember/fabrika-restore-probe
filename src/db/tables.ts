import { defineTables } from '@fabrika/db/tables'
import { vocabulary } from '../vocabulary'
import { columns } from './schema.generated'

export const tables = defineTables(vocabulary, columns)({
	notes: {
		scope: { dimension: 'note', key: 'id', in: { dimension: 'project', column: 'project_id' } },
		actions: { read: 'probe.read', insert: 'probe.write', update: 'probe.write', delete: 'probe.delete' },
		insert: ['title', 'attachment'],
		update: ['reviewed_at'],
		files: { attachment: 'attachments' },
		version: 'version',
		createdBy: 'created_by',
	},
})
