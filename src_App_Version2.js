import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MeetingDetail from './pages/MeetingDetail';
import MeetingVote from './pages/MeetingVote';
import MeetingComment from './pages/MeetingComment';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';

function App() {
  // Lấy quyền admin từ token hoặc context
  const isAdmin = true;
  return (
    <Router>
      <Sidebar isAdmin={isAdmin} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/meeting/:id" element={<MeetingDetail />} />
        <Route path="/meeting/:id/vote" element={<MeetingVote />} />
        <Route path="/meeting/:id/comment" element={<MeetingComment />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;