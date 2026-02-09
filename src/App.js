import './App.css';
import Create from './components/Create';
import Delete from './components/Delete';
import Edit from './components/Edit';
import Home from './components/Home';
import Layout from './components/Layout';
import PageNotFound from './components/PageNotFound';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <>       
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} /> {/* Default route for "/" */}
              <Route path="home" element={<Home />} />
              <Route path="create" element={<Create />} />
              <Route path="edit/id" element={<Edit />} />
              <Route path="delete/id" element={<Delete />} />
              <Route path="*" element={<PageNotFound />} /> {/* Catch-all wild card route for 404 */}
            </Route>
          </Routes>
        </Router>               
    </>
  );
}

export default App;
