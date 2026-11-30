import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import {db,request} from "./lib/client";
import Register from "./app/register";
import "./app/globals.css";
function App(){
 const [user,U]=useState<string|null>(null),[allowed,A]=useState(false),[email,E]=useState(""),[password,P]=useState(""),[message,M]=useState(""),[busy,B]=useState(false);
 useEffect(()=>{const {data}=db.auth.onAuthStateChange((_event,session)=>{U(session?.user.id??null);if(!session)A(false)});return ()=>data.subscription.unsubscribe()},[]);
 useEffect(()=>{let active=true;A(false);if(user)db.from("sixth_form_owner").select("user_id").eq("user_id",user).maybeSingle().then(({data,error})=>{if(active){A(!!data);M(error?"Unable to check access.":data?"":"This account has no access to the register.")}});return()=>{active=false}},[user]);
 async function logout(){const {error}=await db.auth.signOut({scope:"local"});M(error?"Sign-out failed. Please try again.":"")}
 if(allowed&&user)return <Register request={request} signOut={logout}/>;
 return <main style={{maxWidth:540,margin:"6vh auto"}}><h1>Sixth Form Progress</h1><p>Mayfield Grammar School · NPQSL pilot</p><form onSubmit={async e=>{e.preventDefault();B(true);try{const {error}=await db.auth.signInWithPassword({email,password});M(error?"Sign-in failed. Check your details and try again.":"Checking register access…");P("")}finally{B(false)}}}><fieldset><h2>Private register</h2>{user?<button type="button" onClick={logout}>Sign out</button>:<><label>Email<input type="email" autoComplete="username" required value={email} onChange={e=>E(e.target.value)}/></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>P(e.target.value)}/></label><button disabled={busy} className="primary">{busy?"Signing in…":"Sign in"}</button></>}<span role="status">{message}</span></fieldset></form></main>
}
createRoot(document.getElementById("root")!).render(<App/>);
