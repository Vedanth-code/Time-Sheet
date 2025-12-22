import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Reports from './pages/History';
import './index.css';
import Body from './pages/Body';
import { useState } from 'react';
import Tasks from './pages/Tasks';

function App() {

  const [totalDurationMs, setTotalDurationMs] = useState(() => {
    const data = JSON.parse(localStorage.getItem('tasks'));
    console.log("the data is ", data)
    let total = 0;
    data?.map((t) => total += t.durationMs);
    console.log("The time is", total);
    return total;
  });

  const [tasks, setTasks] = useState(() => {
    const data = JSON.parse(localStorage.getItem('tasks'));
    return data || [];
  });

  console.log("In App, the tasks is ", tasks);
  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <main className="flex-1 main-offset">
          <Routes>
            <Route path="/" element={<Dashboard totalDurationMs={totalDurationMs} tasks ={tasks} />} />
            <Route path="/timesheet" element={<Body totalDurationMs={totalDurationMs} setTotalDurationMs={setTotalDurationMs} tasks ={tasks} setTasks={setTasks} />} />
            <Route path="/history" element={<Reports />} />
            <Route path='/tasks' element={<Tasks totalDurationMs={totalDurationMs} tasks ={tasks}/>}/>
            {/* Redirect unknown routes to Dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
