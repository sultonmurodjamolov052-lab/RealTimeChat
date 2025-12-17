import Navbar from "./components/Navbar.tsx";
import AppRouter from "./components/AppRouter.tsx";
import {firestore, auth} from "./firebase";
import {Firestore} from "firebase/firestore";
import * as React from "react";
import {createContext} from "react";
import firebase from "firebase/compat/app";
import {useAuthState} from "react-firebase-hooks/auth";
import Loading from './components/Lodaing.tsx'
interface FirebaseContextType {
    auth: any;
    firestore: Firestore;
    firebase: any;
}

export let Context: React.Context<FirebaseContextType>;
Context = createContext<FirebaseContextType>({} as FirebaseContextType);
console.log(firestore);

function App() {
    const [, loading,] = useAuthState(auth)
    if (loading) return <Loading/>
    return (
        <>
            <Context.Provider value={{firestore, auth, firebase}}>
                <Navbar/>
                <AppRouter/>
            </Context.Provider>
        </>
    )
}

export default App
