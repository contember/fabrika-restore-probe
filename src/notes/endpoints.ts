// A project's notes: a write that may carry a file, a read of them back, the download of a note's file, and a delete.

import { NotFoundError } from '@fabrika/app'
import { file } from '@fabrika/app/contract'
import { app } from '../app-kit'
import { Created, Done, InProject, NewNote, NoteList, OneNote, Versioned } from '../schemas'

export const notes = app.group({ callers: ['human', 'machine', 'agent'] }, (r) => ({
	create: r.mutation({ input: NewNote, output: Created, access: { action: 'probe.write', in: 'project', from: 'projectId' } })
		.handle(async ({ input, ctx }) => {
			const { id } = await ctx.db.target.notes.insert({ title: input.title, attachment: input.attachment ?? null })
			return { id }
		}),
	list: r.query({ input: InProject, output: NoteList, access: { action: 'probe.read', in: 'project', from: 'projectId' } })
		.handle(async ({ ctx }) => {
			const page = await ctx.db.target.notes.list({ orderBy: [['created_at', 'asc']] })
			return {
				items: page.items.map((note) => ({
					id: note.id,
					title: note.title,
					version: note.version,
					createdAt: note.created_at,
					attachment: note.attachment,
				})),
			}
		}),
	attachment: r.query({ input: OneNote, output: file('attachments'), access: { action: 'probe.read', on: 'note', from: 'id' } })
		.handle(async ({ ctx }) => {
			const note = await ctx.db.target.get()
			if (note.attachment === null) throw new NotFoundError('the note has no attachment')
			return note.attachment
		}),
	remove: r.mutation({ input: Versioned, output: Done, access: { action: 'probe.delete', on: 'note', from: 'id' } })
		.handle(async ({ input, ctx }) => {
			await ctx.db.target.remove({ expectVersion: input.expectVersion })
			return { id: ctx.target.value }
		}),
}))
