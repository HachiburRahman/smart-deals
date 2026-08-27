/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { GoogleAuthProvider, signInWithPopup,createUserWithEmailAndPassword,signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {
    const provider = new GoogleAuthProvider();
    const [user,setUser]=useState(null)
    const [loading,setLoading]=useState(true)

    const createUserGoogle=()=>{
        setLoading(true)
        return signInWithPopup(auth, provider)

    }

    const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const loginUser=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth, (currentUser)=>{
          setUser(currentUser);
          setLoading(false)
     })
      return ()=>{
          unsubscribe();
      }
    },[])

     const logOut=()=>{
        setLoading(true)
        return signOut(auth)
     }


    const info={
        createUserGoogle,
        createUser,
        loginUser,
        user,
        logOut,
        loading
    }
    return (
       <AuthContext value={info}>{children}</AuthContext>
    );
};

export default AuthProvider;