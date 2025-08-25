import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './Pages/Login';
import AdminDashboard from './Pages/AdminDashboard';
import EmployeeDashboard from './Pages/EmployeeDashboard'
import AllAssets from './components/Employee/AllAssets';
import YourAssets from './components/Employee/YourAssets';
import ContactForm from './components/Employee/ContactForm';
// import RequestPurchase from './components/Employee/RequestPurchase';
import ReturnAsset from './components/Employee/ReturnAsset';
import Assets from './components/Admin/Assets';
import Reports from './components/Admin/Reports';
import Summary from './components/Admin/Summary';
import Employees from './components/Admin/Employees';
import Maintainence from './components/Admin/Maintainence';
import RequestsandApproval from './components/Admin/RequestsandApproval';


function App() {
  return (
    <Routes>
    <Route path='/' element={<Login/>}/>
     {/* EmployeeRoutes */}
     <Route path='/employeedashboard' element={
  localStorage.getItem('user') ? <EmployeeDashboard /> : <Navigate to='/' />
}/>
    <Route path='/allassets' element={<AllAssets/>}/>
    <Route path='/yourassets' element={<YourAssets/>}/>
    <Route path='/contactform' element={<ContactForm/>}/>
    {/* <Route path='/requestpurchase' element={<RequestPurchase/>}/> */}
    <Route path='/returnasset' element={<ReturnAsset/>}/>

    {/* AdminRoutes */}
    <Route path='/admindashboard' element={<AdminDashboard/>}/>
    <Route path='/assets' element={<Assets/>}/> 
    <Route path='/employees' element={<Employees/>}/>
    <Route path='/maintainence' element={<Maintainence/>}/>
    <Route path='/reports' element={<Reports/>}/>
    <Route path='/requestandapproval' element={<RequestsandApproval/>}/>
    <Route path='/summary' element={<Summary/>}/>
{/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
  );
}

export default App;
