import { Link, Outlet, useNavigate } from "react-router-dom";
import logo from "../logo.svg";

function Layout(){
    var navigate = useNavigate();

    var btn_home = () =>{
        navigate("/");
    }

    var btn_create = () =>{
        navigate("/create");
    }

    var btn_edit = () =>{
        navigate("/edit");
    }

    var btn_delete = () =>{
        navigate("/delete");
    }

    return(
        <div>
            <header>
                <div className="row">
                    <div className="col-sm-1">
                        <img src={logo} alt="Logo" style={{width: "100px", height: "100px"}} />
                    </div>
                    <div className="col-sm-11"><h1>Welcome to My Website</h1></div>
                </div>                
                <nav className="nav">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/create">Create a new employee</Link></li> 
                        <li><Link to="/edit">Edit an employee</Link></li> 
                        <li><Link to="/delete">Delete an employee</Link></li>               
                    </ul>
                </nav>
                <div>
                    <input type="button" value="Home" className="btn btn-primary" onClick={btn_home} />
                    <input type="button" value="Create" className="btn btn-secondary" onClick={btn_create} />
                    <input type="button" value="Edit" className="btn btn-success" onClick={btn_edit} />
                    <input type="button" value="Delete" className="btn btn-danger" onClick={btn_delete} />
                </div>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <p>&copy; 2024 My Website</p>
            </footer>
        </div>
    );
}

export default Layout;