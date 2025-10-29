import { createRoot } from 'react-dom/client'

import Layout from '../layouts'

function GamePage() {
	return (
		<div className="text-center">
			<h1 className="text-4xl font-bold mb-4">Game Page</h1>
			<p className="text-lg text-gray-600">
				This is the placeholder for the chess game board and controls.
			</p>
		</div>
	)
}

const root = createRoot(document.getElementById('elysia')!)
root.render(
	<Layout>
		<GamePage />
	</Layout>
)
