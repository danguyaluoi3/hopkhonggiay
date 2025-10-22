import ResponsiveSidebar from './components/ResponsiveSidebar';

function App() {
  const isAdmin = true; // Đọc từ token hoặc context
  return (
    <>
      <ResponsiveSidebar isAdmin={isAdmin} />
      {/* Phần nội dung các trang */}
    </>
  );
}