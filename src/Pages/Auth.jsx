import React, { useEffect, useState } from 'react';
import Header from '../User/Components/Header';
import Footer from '../User/Components/Footer';
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLoginAPI, LoginAPI, registerAPI } from '../Services/allAPIs';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [userdetails, setuserdetails] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: ""
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate(); 

  


  const handleRegister = async () => {
    const { username, email, password } = userdetails;

    if (!username || !email || !password) {
      toast.warn('Please fill the details!', {
        position: "top-center",
        autoClose: 3000,
      });
    } else if (password !== confirmPassword) {
      toast.error("Passwords do not match", {
        position: "top-center",
        autoClose: 3000,
      });
    } else {
      try {
        const result = await registerAPI(userdetails);
        console.log(result);

        if (result.status == 200) {
          toast.success('Registration successful!', {
            position: "top-center",
            autoClose: 3000,
          });
          setuserdetails({ username: "", email: "", password: "" });
          setConfirmPassword("");

          setTimeout(() => {
            setIsLogin(true);
          }, 4000)

        } else {
          toast.error(result.response.data || "Registration failed", {
            position: "top-center",
            autoClose: 3000,
          });
        }
      } catch (error) {
        toast.error("Something went wrong. Please try again.", {
          position: "top-center",
          autoClose: 3000,
        });
      }
    }
  };

  const handleLogin = async () => {
    const { email, password } = loginDetails;


    if (!email || !password) {
      toast.warn('Please fill the details!', {
        position: "top-center",
        autoClose: 3000,
      });
    } else {
      try {
        const result = await LoginAPI(loginDetails);
        console.log(result);
        if (result.status == 200) {

          sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
          sessionStorage.setItem("token", result.data.token)

          toast.success('Login successful!', {
            position: "top-center",
            autoClose: 3000,
          });
          setLoginDetails({ email: "", password: "" });
          if (result.data.existingUser.email === "admin@gmail.com") {
            navigate('/admin-home');
          } else if (result.data.existingUser.email === "agent@gmail.com") {
            navigate('/agent-home');
          } else {
            navigate('/');
          }

        } else {
          toast.error(result.response.data || "Login failed", {
            position: "top-center",
            autoClose: 3000,
          });
        }
      } catch (error) {
        toast.error("Something went wrong. Please try again.", {
          position: "top-center",
          autoClose: 3000,
        });
      }
    }
  };


  const handleGoogleAuth = async(credentialResponse)=>{
    console.log(credentialResponse);
    const decode = jwtDecode(credentialResponse.credential)
    console.log(decode);

    try {
      const result = await GoogleLoginAPI
    ({username:decode.name,email:decode.email,password:'googlepswd',photo:decode.picture})
    console.log(result);
     if (result.status == 200) {

          sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
          sessionStorage.setItem("token", result.data.token)

          toast.success('Login successful!', {
            position: "top-center",
            autoClose: 3000,
          });
          setLoginDetails({ email: "", password: "" });
          if (result.data.existingUser.email === "admin@gmail.com") {
            navigate('/admin-home');
          } else if (result.data.existingUser.email === "agent@gmail.com") {
            navigate('/agent-home');
          } else {
            navigate('/');
          }

        } else {
          toast.error(result.response.data || "Login failed", {
            position: "top-center",
            autoClose: 3000,
          });
        }
    } catch (error) {
      console.log("error" + error);
      
    }
      
    
    
  }



  return (
    <div>
      <Header />

      <div className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url('https://images.pexels.com/photos/1353938/pexels-photo-1353938.jpeg')` }}>
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 backdrop-blur-md bg-opacity-80">
          <h2 className="text-4xl font-bold text-green-600 text-center mb-6">
            {isLogin ? 'Login' : 'Register'}
          </h2>

          <form className="flex flex-col gap-4">
            {isLogin ? (
              <>
                <input type="email" placeholder="Email" className="border border-green-400 rounded-md px-4 py-3 bg-green-100"
                  onChange={(e) => setLoginDetails({ ...loginDetails, email: e.target.value })} />
                <input type="password" placeholder="Password" className="border border-green-400 rounded-md px-4 py-3 bg-green-100"
                  onChange={(e) => setLoginDetails({ ...loginDetails, password: e.target.value })} />
                <p className="text-right text-sm text-gray-500 hover:underline cursor-pointer">Forgot your Password?</p>

                <button type="button" className="bg-green-600 hover:bg-green-700 text-white rounded-md py-3 font-semibold transition duration-300"
                  onClick={handleLogin}>Login</button>
                <div>------------------------------------OR------------------------------</div>
                <GoogleLogin 
                  onSuccess={credentialResponse => {
                    console.log(credentialResponse);
                    handleGoogleAuth(credentialResponse)
                  }}
                  onError={() => {
                    console.log('Login Failed');
                  }}
                />
                <p className="text-center text-gray-600">Don't have an account?
                  <button type="button" onClick={() => setIsLogin(false)}
                    className="text-blue-500 font-medium ml-2 hover:underline">Register Now</button>
                </p>
              </>
            ) : (
              <>
                <input type="text" placeholder="User Name" className="border border-green-400 rounded-md px-4 py-3 bg-green-100"
                  onChange={e => setuserdetails({ ...userdetails, username: e.target.value })} />
                <input type="email" placeholder="Email" className="border border-green-400 rounded-md px-4 py-3 bg-green-100"
                  onChange={e => setuserdetails({ ...userdetails, email: e.target.value })} />
                <input type="password" placeholder="Password" className="border border-green-400 rounded-md px-4 py-3 bg-green-100"
                  onChange={e => setuserdetails({ ...userdetails, password: e.target.value })} />
                <input type="password" placeholder="Confirm Password" className="border border-green-400 rounded-md px-4 py-3 bg-green-100"
                  onChange={e => setConfirmPassword(e.target.value)} />
                <button type="button" className="bg-green-600 hover:bg-green-700 text-white rounded-md py-3 font-semibold transition duration-300"
                  onClick={handleRegister}>Register</button>
                <p className="text-center text-gray-600">Already have an account?
                  <button type="button" onClick={() => setIsLogin(true)}
                    className="text-blue-500 font-medium ml-2 hover:underline">Login Here</button>
                </p>
              </>
            )}
          </form>
        </div>
      </div>

      <Footer />
      <ToastContainer />
    </div>
  );
}

export default Auth;
