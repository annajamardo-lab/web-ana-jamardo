export function Footer() {
  return (
    <footer className="border-t border-mist bg-paper px-6 py-8">
      <div className="page-container flex flex-col items-center justify-between gap-4 text-sm text-deep-teal md:flex-row">
        <p>© {new Date().getFullYear()} Ana Jamardo Chenlo</p>
        <p>Formadora · Sector marítimo · Docencia</p>
      </div>
    </footer>
  );
}
