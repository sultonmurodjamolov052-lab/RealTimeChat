import Login from "./components/Login.tsx";
import {CHAT_ROUTE, LOGIN_ROUTE} from "./untils/consts.tsx";
import Chat from "./components/Chat.tsx";


export const publicRoutes = [
    {
        path: LOGIN_ROUTE,
        component: Login,
    }
]

export const privateRoutes = [
    {
        path: CHAT_ROUTE,
        component: Chat,
    }
]