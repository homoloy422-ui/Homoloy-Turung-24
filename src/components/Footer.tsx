export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm opacity-60 font-medium tracking-wide">
          © {currentYear} Homoloy Turung. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
