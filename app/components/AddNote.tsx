'use client';

import { useState } from 'react';

export default function AddNode({ setShowAddNoteButton, noteList, setNoteList }) {
	const [content, setContent] = useState('');

	const handleContentChanged = e => {
		setContent(e.target.value);
	};
	const handleSave = e => {
		// save content to list
		setNoteList([content, ...noteList]);
		setShowAddNoteButton(true);
	};
	const handleCancel = e => {
		// go back to parent
		setShowAddNoteButton(true);
	};

	return (
		<div>
			Enter note:
			<div>
				<textarea value={content} onChange={handleContentChanged}></textarea>
			</div>
			<button onClick={handleSave}>Save</button>
			<button onClick={handleCancel}>Cancel</button>
		</div>
	);
}
