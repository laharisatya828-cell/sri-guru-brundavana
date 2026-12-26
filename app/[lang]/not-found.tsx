import Link from 'next/link'
export default function Missing() {
  return (
    <div className="wrap blockpad text-center">
      <h1>404</h1>
      <p>Ee page dorakaledu.</p>
      <Link className="btn" href="/te">
        Home ki vellandi
      </Link>
    </div>
  )
}
