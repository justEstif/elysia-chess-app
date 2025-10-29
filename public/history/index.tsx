import { createRoot } from 'react-dom/client'

import Layout from '../layouts'

function HistoryPage() {
	return (
		<div className="text-center">
			<h1 className="text-4xl font-bold mb-4">History Page</h1>
			<p className="text-lg text-gray-600">
				This is the placeholder for viewing past games and game history.
			</p>
		</div>
	)
}

const root = createRoot(document.getElementById('elysia')!)
root.render(
	<Layout>
		<HistoryPage />
	</Layout>
)
