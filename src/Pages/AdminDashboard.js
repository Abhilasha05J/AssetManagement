import React, { useState, useEffect } from "react";
import Assets from '../components/Admin/Assets';
import Reports from '../components/Admin/Reports';
import Summary from '../components/Admin/Summary';
import Employees from '../components/Admin/Employees';
import Maintainence from '../components/Admin/Maintainence';
import RequestedAssets from '../components/Admin/RequestedAssets';
import RequestsandApproval from '../components/Admin/RequestsandApproval';
import { Link } from 'react-router-dom';
import * as XLSX from 'xlsx';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState("summary")
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const renderTab = () => {
        switch (activeTab) {
            case "assets":
                return <Assets searchQuery={searchQuery} />;
            case "employees":
                return <Employees searchQuery={searchQuery} />;
            case "maintainence":
                return <Maintainence searchQuery={searchQuery} />;
            case "reports":
                return <Reports searchQuery={searchQuery} />;
            case "requestandapproval":
                return <RequestsandApproval searchQuery={searchQuery} />;
            case "requestedassets":
                return <RequestedAssets searchQuery={searchQuery} />;
            default:
                return <Summary searchQuery={searchQuery} />;
        }
    }
    const handleLogout = () => {
        // Remove the token and user from localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("token_expiry");

        // Redirect to login page
        toast.success("Logged out successfully!");
        navigate('/login');
    };

    return (
        <div id="wrapper">


            {/* <!-- Sidebar --> */}
            <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar" >

                {/* <!-- Sidebar - Brand --> */}
                <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admindashboard" onClick={() => setActiveTab("summary")}>
                    <div className="sidebar-brand-icon rotate-n-15">
                        <i className="fas fa-laugh-wink"></i>
                    </div>
                    <div className="sidebar-brand-text mx-3">Dashboard<sup></sup></div>
                </Link>

                {/* <!-- Divider --> */}
                <hr className="sidebar-divider my-0" />

                {/* <!-- Nav Item - Dashboard --> */}
                <li className="nav-item active">
                    <Link className="nav-link" onClick={() => setActiveTab("summary")}>
                        <i className="fas fa-tachometer-alt"></i>
                        <span>Overview</span></Link>
                </li>
                {/* 
           

            {/* <!-- Heading -->
            <!-- Nav Item - Pages Collapse Menu --> */}
                <li className="nav-item">
                    <button className="nav-link collapsed" onClick={() => setActiveTab("assets")} data-bs-toggle="collapse" data-target="#collapseTwo"
                        aria-expanded="true" aria-controls="collapseTwo">
                        <i className="fas fa-clipboard-list"></i>
                        <span>Assets</span>
                    </button>
                </li>

                {/* <!-- Nav Item - Utilities Collapse Menu --> */}
                <li className="nav-item">
                    <button className="nav-link collapsed" onClick={() => setActiveTab("employees")} data-target="#collapseUtilities"
                        aria-expanded="true" aria-controls="collapseUtilities">
                        <i className="fas fa-user"></i>
                        <span>Active Users</span>
                    </button>

                </li>
                {/* <!-- Nav Item - Tables --> */}
                <li className="nav-item">
                    <button className="nav-link" onClick={() => setActiveTab("requestedassets")}>
                        <i className="fas fa-fw fa-table"></i>
                        <span>Requested Assets</span></button>
                </li>


                {/* <!--Nav Item - maintainnace--> */}
                <li className="nav-item">
                    <button className="nav-link" onClick={() => setActiveTab("maintainence")}>
                        <i className="fas fa-fw fa-wrench"></i>
                        <span>Maintainance</span></button>
                </li>

                {/* <!-- Nav Item - Pages Collapse Menu --> */}
                <li className="nav-item">
                    <button className="nav-link collapsed" onClick={() => setActiveTab("requestandapproval")} data-bs-toggle="collapse" data-target="#collapsePages"
                        aria-expanded="true" aria-controls="collapsePages">
                        <i className="fas fa-fw fa-envelope"></i>
                        <span>Employee Messages</span>
                    </button>
                </li>

                {/* <!-- Nav Item - Charts --> */}
                <li className="nav-item">
                    <button className="nav-link" onClick={() => setActiveTab("reports")}>
                        <i className="fas fa-fw fa-chart-area"></i>
                        <span>Reports</span></button>
                </li>

                {/* <!-- Divider --> */}
                <hr className="sidebar-divider d-none d-md-block" />

                {/* <!-- Sidebar Toggler (Sidebar) --> */}
                <div className="text-center d-none d-md-inline">
                    <button className="rounded-circle border-0" id="sidebarToggle" data-bs-toggle="collapse" data-bs-target="#accordionSidebar"
                    ></button>
                </div>



            </ul>
            {/* <!-- End of Sidebar -->

             <!-- Content Wrapper --> */}
            <div id="content-wrapper" className="d-flex flex-column">

                {/* <!-- Main Content --> */}
                <div id="content">

                    {/* <!-- Topbar --> */}
                    <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">

                        {/* <!-- Sidebar Toggle (Topbar) --> */}
                        <button id="sidebarToggleTop" className="btn btn-link d-md-none rounded-circle mr-3" data-bs-toggle="collapse"
                            data-bs-target="#accordionSidebar">
                            <i className="fa fa-bars"></i>
                        </button>

                        {/* <!-- Topbar Search --> */}
                        <form
                            className="d-none d-sm-inline-block form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
                            <div className="input-group">
                                <input type="text" className="form-control bg-light border-0 small" placeholder="Search for..."
                                    aria-label="Search" aria-describedby="basic-addon2" />
                                <div className="input-group-append">
                                    <button className="btn btn-primary" type="button">
                                        <i className="fas fa-search fa-sm"></i>
                                    </button>
                                </div>
                            </div>
                        </form>

                        {/* <!-- Topbar Navbar --> */}
                        <ul className="navbar-nav ml-auto">

                            {/* <!-- Nav Item - Search Dropdown (Visible Only XS) --> */}
                            <li className="nav-item dropdown no-arrow d-sm-none">
                                <a className="nav-link dropdown-toggle" href="/" id="searchDropdown" role="button"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <i className="fas fa-search fa-fw"></i>
                                </a>
                                {/* <!-- Dropdown - Messages --> */}
                                <div className="dropdown-menu dropdown-menu-right p-3 shadow animated--grow-in"
                                    aria-labelledby="searchDropdown">
                                    <form className="form-inline mr-auto w-100 navbar-search">
                                        <div className="input-group">
                                            <input type="text" className="form-control bg-light border-0 small"
                                                placeholder="Search for..." aria-label="Search" value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                aria-describedby="basic-addon2" />
                                            <div className="input-group-append">
                                                <button className="btn btn-primary" type="button">
                                                    <i className="fas fa-search fa-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </li>

                            {/* <!-- Nav Item - Alerts --> */}
                            <li className="nav-item dropdown no-arrow mx-1">
                                <a className="nav-link dropdown-toggle" href="/" id="alertsDropdown" role="button"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <i className="fas fa-bell fa-fw"></i>
                                    {/* <!-- Counter - Alerts --> */}
                                    <span className="badge badge-danger badge-counter">3+</span>
                                </a>
                                {/* <!-- Dropdown - Alerts --> */}
                                <div className="dropdown-list dropdown-menu dropdown-menu-right shadow animated--grow-in"
                                    aria-labelledby="alertsDropdown">
                                    <h6 className="dropdown-header">
                                        Alerts Center
                                    </h6>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="mr-3">
                                            <div className="icon-circle bg-primary">
                                                <i className="fas fa-file-alt text-white"></i>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="small text-gray-500">Date</div>
                                            <span className="font-weight-bold">Expiring Warranties</span>
                                        </div>
                                    </a>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="mr-3">
                                            <div className="icon-circle bg-success">
                                                <i className="fas fa-donate text-white"></i>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="small text-gray-500">Date</div>
                                            Low Stock Alerts
                                        </div>
                                    </a>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="mr-3">
                                            <div className="icon-circle bg-warning">
                                                <i className="fas fa-exclamation-triangle text-white"></i>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="small text-gray-500">Date</div>
                                            Upcoming Maintenance Due
                                        </div>
                                    </a>
                                    <a className="dropdown-item text-center small text-gray-500" href="/">Show All Alerts</a>
                                </div>
                            </li>

                            {/* <!-- Nav Item - Messages --> */}
                            <li className="nav-item dropdown no-arrow mx-1">
                                <a className="nav-link dropdown-toggle" href="/" id="messagesDropdown" role="button"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <i className="fas fa-envelope fa-fw"></i>
                                    {/* <!-- Counter - Messages --> */}
                                    <span className="badge badge-danger badge-counter">7</span>
                                </a>
                                {/* <!-- Dropdown - Messages --> */}
                                <div className="dropdown-list dropdown-menu dropdown-menu-right shadow animated--grow-in"
                                    aria-labelledby="messagesDropdown">
                                    <h6 className="dropdown-header">
                                        Queries
                                    </h6>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="dropdown-list-image mr-3">
                                            <img className="rounded-circle" src="img/undraw_profile_1.svg"
                                                alt="..." />
                                            <div className="status-indicator bg-success"></div>
                                        </div>
                                        <div className="font-weight-bold">
                                            <div className="text-truncate">Hi there! I am wondering if you can help me with a
                                                problem I've been having.</div>
                                            <div className="small text-gray-500">Employee Name · Time</div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="dropdown-list-image mr-3">
                                            <img className="rounded-circle" src="img/undraw_profile_2.svg"
                                                alt="..." />
                                            <div className="status-indicator"></div>
                                        </div>
                                        <div>
                                            <div className="text-truncate">I have the photos that you ordered last month, how
                                                would you like them sent to you?</div>
                                            <div className="small text-gray-500">Employee Name · Time</div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="dropdown-list-image mr-3">
                                            <img className="rounded-circle" src="img/undraw_profile_3.svg"
                                                alt="..." />
                                            <div className="status-indicator bg-warning"></div>
                                        </div>
                                        <div>
                                            <div className="text-truncate">Last month's report looks great, I am very happy with
                                                the progress so far, keep up the good work!</div>
                                            <div className="small text-gray-500">Employee Name · Time</div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item d-flex align-items-center" href="/">
                                        <div className="dropdown-list-image mr-3">
                                            <img className="rounded-circle" src="https://source.unsplash.com/Mv9hjnEUHR4/60x60"
                                                alt="..." />
                                            <div className="status-indicator bg-success"></div>
                                        </div>
                                        <div>
                                            <div className="text-truncate">Am I a good boy? The reason I ask is because someone
                                                told me that people say this to all dogs, even if they aren't good...</div>
                                            <div className="small text-gray-500">Employee Name · Time</div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item text-center small text-gray-500" href="/">Read More Messages</a>
                                </div>
                            </li>

                            <div className="topbar-divider d-none d-sm-block"></div>

                            {/* <!-- Nav Item - User Information --> */}
                            <li className="nav-item dropdown no-arrow">
                                <a className="nav-link dropdown-toggle" href="/" id="userDropdown" role="button"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">Admin</span>
                                    <img className="img-profile rounded-circle"
                                        src="profileImage.jpg" alt="..." />
                                </a>
                                {/* <!-- Dropdown - User Information --> */}
                                <div className="dropdown-menu dropdown-menu-right shadow animated--grow-in"
                                    aria-labelledby="userDropdown">
                                    <a className="dropdown-item" href="/">
                                        <i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i>
                                        Profile
                                    </a>
                                    <a className="dropdown-item" href="/">
                                        <i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i>
                                        Settings
                                    </a>
                                    <a className="dropdown-item" href="/">
                                        <i className="fas fa-list fa-sm fa-fw mr-2 text-gray-400"></i>
                                        Activity Log
                                    </a>
                                    <div className="dropdown-divider"></div>
                                    <button className="dropdown-item" onClick={handleLogout}>
                                        <i className="fas fa-fw fa-sign-out-alt"></i>
                                        Logout
                                    </button>
                                </div>
                            </li>

                        </ul>

                    </nav>
                    {/* <!-- End of Topbar --> */}

                    {/* <!-- Begin Page Content --> */}
                    {renderTab()}
                </div>

                <footer className="sticky-footer bg-white">
                    <div className="container my-auto">
                        <div className="copyright text-center my-auto">
                            <span>Copyright &copy;</span>
                        </div>
                    </div>
                </footer></div>



            <ToastContainer />
        </div>
    );
};

export default AdminDashboard;