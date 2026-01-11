export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-10">
      <div className="max-w-7xl mx-auto py-6 px-4 text-center border-t border-blue-800">
        <p className="text-sm text-gray-200">
          &copy; {new Date().getFullYear()} Campus Complaints. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
