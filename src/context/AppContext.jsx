import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    axios.defaults.withCredentials = true;

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [isLoggedin, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);

    const getUserData = async () => {

        try{
            const {data} = await axios.post(backendUrl + "/api/user/data");

            if( data.success){
                setUserData(data.userData);
            }
            else{
                toast.error(data.message);
            }
        }
        catch(err){
            toast.error(err.message);
        }

    }

    const getAuthState = async () => {

        try{
            const {data} = await axios.post(backendUrl + "/api/auth/is-auth");

            if( data.success){
                setIsLoggedIn(true);
                await getUserData();
            }
            else{
                toast.error(data.message);
            }
        }
        catch(err){
            toast.error(err.message);
        }

    }

    useEffect(()=> {
        getAuthState();
    },[]);

    const value = {
        backendUrl,
        isLoggedin,
        setIsLoggedIn,
        userData,
        setUserData,
        getUserData,
        getAuthState
    }

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
    
}

export const useAppContext = () => useContext(AppContext);