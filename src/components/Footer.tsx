export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-6 bg-white text-gray-900">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm font-medium tracking-wide opacity-80">
          © {currentYear} Homoloy Turung. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
