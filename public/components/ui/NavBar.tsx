export default function NavBar() {
	return (
		<div className="navbar bg-base-100 shadow-sm">
			<div className="flex-1">
				<a href="/" className="btn btn-ghost text-xl">
					♟️ Chess App
				</a>
			</div>
			<div className="flex-none">
				<ul className="menu menu-horizontal px-1">
					<li>
						<a href="/">Dashboard</a>
					</li>
					<li>
						<a href="/game">Game</a>
					</li>
					<li>
						<a href="/history">History</a>
					</li>
					<li>
						<a href="/profile">Profile</a>
					</li>
				</ul>
			</div>
		</div>
	)
}
