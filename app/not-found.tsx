import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ maxWidth: "600px", margin: "4rem auto", textAlign: "center", padding: "2rem" }}>
      <h1>404 – Product Not Found</h1>
      <p style={{ margin: "1rem 0" }}>
        That item doesn’t exist in the ShipYard catalog.
      </p>
      <Link href="/">Return to Storefront</Link>
    </main>
  );
}