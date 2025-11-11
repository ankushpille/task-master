'use client';

import AddNote from './AddNote';
import { useState } from 'react';

export default function HomeContent() {
	const [showAddNoteButton, setShowAddNoteButton] = useState(true);
	const [noteList, setNoteList] = useState([]);

	const handleAddNoteButton = e => {
		setShowAddNoteButton(false);
	};

	return (
		<div>
			{showAddNoteButton ? (
				<button onClick={handleAddNoteButton}>Add note</button> //
			) : (
				<AddNote setShowAddNoteButton={setShowAddNoteButton} noteList={noteList} setNoteList={setNoteList} />
			)}
			<br />
			<br />
			<br />
			<div>
				My Notes
				<ul>
					{noteList.map((item, index) => {
						return <li key={index}>{item}</li>;
					})}
				</ul>
			</div>
		</div>
	);
}
