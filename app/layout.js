import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Household Appliance Inventory",
  description: "Server-side web development database project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div>
            <h1>Household Appliance Inventory</h1>
            <p>MySQL database storage</p>
          </div>

          <nav>
            <Link href="/">Home</Link>
            <Link href="/add">Add</Link>
            <Link href="/search">Search</Link>
            <Link href="/update">Update</Link>
            <Link href="/delete">Delete</Link>
          </nav>
        </header>

        <main className="page-wrap">{children}</main>
      </body>
    </html>
  );
}