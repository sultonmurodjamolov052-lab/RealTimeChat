import {Button} from "antd";
import './stayle.css'
import {Link} from "react-router-dom";
import {LOGIN_ROUTE} from "../untils/consts.tsx";
import {useContext} from "react";
import {Context} from "../App.tsx";
import {useAuthState} from "react-firebase-hooks/auth";

const Navbar = () => {
    const {auth} = useContext(Context);
    const [user] = useAuthState(auth)
    return (
        <div>
            <div className="navbar">
                {user ?
                        <Button onClick={()=>auth.signOut()} type={'text'}>Выйти</Button>
                    :
                    <Link to={LOGIN_ROUTE}>
                        <Button type={'text'}>Логин</Button>
                    </Link>
                }
            </div>
        </div>
    );
};

export default Navbar;