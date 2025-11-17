import Login from "./Login/Login";
import Signup from "./Signup/Signup";
import Home from "./Home/Home";
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Message from "./Message/Message";
import UserContextProvider from "./Context/userContext";
import Profile from "./Profile/Profile";

const App = () => {
    return (
        <UserContextProvider>
            <div>
                <ToastContainer />
                <Message />
                <Routes>
                    <Route path="/" element={<Home />}></Route>
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </div>
        </UserContextProvider>


    )
}

export default App;