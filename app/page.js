import Link from "next/link";

export default function Home() {
  return (
    <section>
      <div className="card">
        <h2>Welcome</h2>
        <p>
          This application keeps appliances and owner details in MSQL database.
          It can be used to record purchsaes and managing exixsting entries. 
        </p>
      </div>

      <div className="card-grid">
        <div className="card">
          <Link href="/add">
            <h2>Add new</h2>
            <p>Add a new appliance and user.</p>
          </Link>
        </div>

        <div className="card">
          <Link href="/search">
            <h2>Search</h2>
            <p>Search for appliance records by serial number or other details.</p>
          </Link>
        </div>

        <div className="card">
          <Link href="/update">
            <h2>Update</h2>
            <p>Update appliance and user information.</p>
          </Link>
        </div>

        <div className="card">
          <Link href="/delete">
            <h2>Delete</h2>
            <p>Find an appliance and confirm deletion.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}