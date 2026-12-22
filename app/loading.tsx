export default function Loading() {
  return (
    <main className="site-route-loading" role="status" aria-label="Loading page">
      <div className="site-route-loading-inner">
        <img
          className="site-route-loading-logo"
          src="/images/IMG_5999%20(1).PNG"
          alt="Jumping.in"
          width="320"
          height="140"
        />
        <span className="site-route-loading-spinner" aria-hidden="true" />
        <span className="site-route-loading-label">GETTING YOUR ADVENTURE READY</span>
      </div>
    </main>
  );
}
