export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} FABIO LECHUGA. TODOS LOS DERECHOS RESERVADOS.
        </p>
        <p className="font-mono text-[11px] text-muted">
          DISEÑADO &amp; CONSTRUIDO EN MEDELLÍN, CO
        </p>
      </div>
    </footer>
  );
}
