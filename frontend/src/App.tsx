import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import BlueprintList from './pages/BlueprintList';
import CreateBlueprint from './pages/CreateBlueprint';
import ContractList from './pages/ContractList';
import CreateContract from './pages/CreateContract';
import ContractDetail from './pages/ContractDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex space-x-8">
                <Link to="/" className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 border-b-2 border-transparent hover:border-gray-300">
                  Dashboard
                </Link>
                <Link to="/blueprints" className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 border-b-2 border-transparent hover:border-gray-300">
                  Blueprints
                </Link>
                <Link to="/contracts" className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 border-b-2 border-transparent hover:border-gray-300">
                  Contracts
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/blueprints" element={<BlueprintList />} />
            <Route path="/blueprints/create" element={<CreateBlueprint />} />
            <Route path="/contracts" element={<ContractList />} />
            <Route path="/contracts/create" element={<CreateContract />} />
            <Route path="/contracts/:id" element={<ContractDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
