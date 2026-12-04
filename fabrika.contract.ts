// The probe's whole access surface: the notes mount, the health check and the attachments file kind.

import { app } from './src/app-kit'
import { notes } from './src/notes/endpoints'

export const contract = app.contract((c) => ({
	notes: c.rpc('/notes', notes),
	health: c.health('/healthz'),
	files: { attachments: c.files({ maxBytes: 1048576, types: ['text/plain', 'application/octet-stream'] }) },
}))
