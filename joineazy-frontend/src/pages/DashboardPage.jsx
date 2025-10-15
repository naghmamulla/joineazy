import { isProfessor } from '../utils/auth';
import Navbar from '../components/Navbar/Navbar';
import StudentDashboard from '../components/Dashboard/StudentDashboard';
import ProfessorDashboard from '../components/Dashboard/ProfessorDashboard';

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isProfessor() ? <ProfessorDashboard /> : <StudentDashboard />}
      </div>
    </div>
  );
};

export default DashboardPage;