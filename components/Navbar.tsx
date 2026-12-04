import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 bg-gray-800 text-white">
      <Link href="/">Home</Link>
      <Link href="/count">Count</Link>
      <Link href="/github_link">GitHub</Link>
      <Link href="/store">Store</Link>
    </nav>
  );
}