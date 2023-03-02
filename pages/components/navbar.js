import Link from "next/link";
import React from "react";
// import "../../configureAmplify";
import { Amplify } from "aws-amplify";
import awsExports from "../../src/aws-exports";
import "@aws-amplify/ui-react/styles.css";
import { useState, useEffect } from "react";
import { Auth, Hub } from "aws-amplify";
import Image from "next/image";
import DSHSeal from "../../public/DHSseal.png";
import styles from "../../styles/navbar.module.css";
Amplify.configure(awsExports);

const Navbar = () => {
  const [signedUser, setSignedUser] = useState(false);
  useEffect(() => {
    authListener();
  }, []);

  const signOut = async () => {
    try {
      await Auth.signOut();
    } catch (error) {
      console.log("error signing out: ", error);
    }
  };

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
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive(!active);
  };

  return (
    <>
      <nav
        className={`flex items-center flex-wrap bg-blue-400 p-3 ${styles.navMain}`}
      >
        <Link href="/">
          <p className="inline-flex items-center p-2 mr-4 ">
            <Image
              style={{ width: "50px", margin: "0 1rem 0 0" }}
              src={DSHSeal}
              alt="Picture of the author"
            />
            <span className="text-xl text-white tracking-wide">
              Message Design Dashboard Prototype
            </span>
          </p>
        </Link>
        <button
          className=" inline-flex p-3 hover:bg-blue-600 rounded lg:hidden text-white ml-auto hover:text-white outline-none"
          onClick={handleClick}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        {/*Note that in this div we will use a ternary operator to decide whether or not to display the content of the div  */}

        <div
          className={`${
            active ? "" : "hidden"
          }   w-full lg:inline-flex lg:flex-grow lg:w-auto`}
        >
          <div className=" lg:flex-row lg:ml-auto lg:w-auto w-full lg:items-center items-start  flex flex-col lg:h-auto">
            {signedUser && (
              <div className={styles.navLinks}>
                <Link className={styles.navItem} style={{ marginRight: "1rem" }} href="dashboard">
                  Dashboard
                </Link>
                <Link className={styles.navItem} style={{ marginRight: "1rem" }} href="/profile">
                  Profile
                </Link>
                <Link className={styles.navItem} href="/" onClick={signOut}>
                  Sign Out
                </Link>
                <Link
                  href="javascript:void(0);"
                  class="icon"
                  onclick="myFunction()"
                >
                  <i class="fa fa-bars"></i>
                </Link>
              </div>
            )}
            {!signedUser &&
              [["Sign In", "/profile"]].map(([title, url], index) => (
                <Link style={{ marginLeft: "1rem" }} href={url} key={index}>
                  <p className="rounded-lg px-3 py-2 text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900">
                    {title}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
