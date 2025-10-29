import { createRoot } from 'react-dom/client'

import Layout from '../layouts'

function ProfilePage() {
	return (
		<div className="text-center">
			<h1 className="text-4xl font-bold mb-4">Profile Page</h1>
			<p className="text-lg text-gray-600">
				This is the placeholder for user profile information and statistics.
			</p>
		</div>
	)
}

const root = createRoot(document.getElementById('elysia')!)
root.render(
	<Layout>
		<ProfilePage />
	</Layout>
)
