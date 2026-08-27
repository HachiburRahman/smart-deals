/* eslint-disable no-unused-vars */
import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const Register = () => {
  const { createUserGoogle,createUser } = use(AuthContext);

  const handleCreateUserGoogle = () => {
    createUserGoogle()
      .then((result) => {
        console.log(result.user);
        const name=result.user.displayName;
        const email=result.user.email;
        const image=result.user.photoURL;
        const newUser={name,email,image}
        fetch('http://localhost:3000/users',{
          method:'POST',
          headers:{
            "content-type":"application/json"
          },
          body:JSON.stringify(newUser)
        })
        .then(res=>res.json())
        .then(data=>{
          console.log('After post',data)
        })
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleCreateUser=(e)=>{
       e.preventDefault();
       const name=e.target.name.value;
       const email=e.target.email.value;
       const image=e.target.image.value;
       const password=e.target.password.value;
       console.log(name,email,image,password)

       createUser(email,password)
       .then(result=>{
        console.log(result.user)
       })
       .catch(error=>{
        console.log(error)
       })
  }
  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto">
      <h2 className="text-3xl font-bold text-center">Register</h2>
      <div className="card-body">
        <fieldset className="fieldset">
          <form onSubmit={handleCreateUser}>
            <label className="label">Name</label>
            <input type="text" className="input" placeholder="Name" name="name"/>
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="Email" name="email"/>
            <label className="label">Image-URL</label>
            <input type="text" className="input" placeholder="Image-URL" name="image" />
            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" name="password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            
              <button className="btn btn-neutral mt-4 bg-linear-to-r from-primary to-secondary w-full">
              Register
            </button>
            
          </form>

          <div className="divider">OR</div>
          <button
            className="btn bg-white text-black border-[#e5e5e5]"
            onClick={handleCreateUserGoogle}
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Signup with Google
          </button>
        </fieldset>
        <p className="font-bold">
          Allready Have An Account?
          <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            <Link to={"/auth/login"}>Login Now</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
