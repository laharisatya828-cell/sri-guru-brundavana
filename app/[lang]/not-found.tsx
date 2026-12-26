import Link from 'next/link'
export default function Missing() {
  return (
    <div className="wrap blockpad text-center">
      <h1>404</h1>
      <p>We couldn’t find this page.</p>
      <Link className="btn" href="/te">
        Return Home
      </Link>
    </div>
  )
}
