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
import styles from "../../styles/navbar.module.css"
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

  return (
    <nav className="navMain">
      <div className={styles.logoAndTitle}>
        <a href="/">
          <Image
            style={{ width: "50px", margin: "0 1rem 0 0" }}
            src={DSHSeal}
            alt="Picture of the author"
          />
        </a>
        <div className={styles.navText}>
        <h6>Message Design Dashboard Prototype</h6>
        </div>
      </div>
      <div className={styles.navLinks}>

      {signedUser && (
        <div className="navLinks">
          <Link style={{ marginRight: "1rem" }} href="dashboard">
            Dashboard
          </Link>
          <Link style={{ marginRight: "1rem" }} href="/profile">
            Profile
          </Link>
          <Link href="/" onClick={signOut}>
            Sign Out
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
    </nav>
  );
};
export default Navbar;
