import {Button, Card} from "antd";
import './stayle.css'
import {useContext} from "react";
import {Context} from "../App.tsx";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";


const Login = () => {
    const {auth} = useContext(Context);
    const login = async () =>{
        const provider = new GoogleAuthProvider();
        const {user} = await signInWithPopup(auth, provider);
        console.log(user);
    }

    return (
        <div className="login">
            <Card title={<h2>Login</h2>} variant="borderless" style={{ width: 260, }}>
                <Button onClick={login}>Войти с помощью GOOGLE</Button>
            </Card>
        </div>
    );
};

export default Login;