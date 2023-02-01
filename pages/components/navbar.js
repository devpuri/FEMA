import Link from "next/link";
import React from "react";
import "../../configureAmplify";
import { useState, useEffect } from "react";
import { Auth, Hub } from "aws-amplify";
import Image from 'next/image'
import DSHSeal from '../../public/DHSseal.png'

const Navbar = () => {
    const [signedUser, setSignedUser] = useState(false);
    useEffect(() => {
        authListener();
      }, []);

    async function authListener() {
        Hub.listen("auth", (data) => {
            switch (data.payload.event) {
              case "signIn":
                return setSignedUser(true);
              case "signOut":
                return setSignedUser(false);
            }
          });
          try {
            await Auth.currentAuthenticatedUser();
            setSignedUser(true);
          } catch (err) {}
      }

    return (
        <nav className='navMain'>
          <a href="/">
            
          <Image
            style={{ width: "50px", margin: "0 1rem 0 0" }}
      // width="200px"
      src={DSHSeal}
      alt="Picture of the author"
    />
        </a>
          <h6 className="navText">Message Design Dashboard</h6>
        {[

          ["Profile", "/profile"]
        ].map(([title,url],index)=>(
            <Link style={{marginLeft:"1rem"}} href={url} key={index}>
            <p className='rounded-lg px-3 py-2 text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900'>
            {title}
            </p>
            </Link>
        ))
//flags
        }
        {signedUser && (
          <div>
            <Link style={{marginRight:"1rem"}} href='create-msg1'>
                Create 90 Message
            </Link>
            
            <Link style={{marginRight:"1rem"}} href='create-msg2'>
                Create 360 Message
            </Link>
            <Link style={{marginRight:"1rem"}} href='/profile'>
                Profile
            </Link>
            <Link href='/my-posts'>
                My Msgs
            </Link>

            </div>
            
            
          )}
          
            
        </nav>
        
    )

}
export default Navbar;