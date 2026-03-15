import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 p-8 page-enter">
          {children}
        </main>
      </div>
    </div>
  );
}