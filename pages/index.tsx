import { useState, useEffect } from "react";
import { API } from "aws-amplify";
import { listMessages } from "./../src/graphql/queries";

export default function Home() {

  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    fetchMsgs();
  }, []);

  async function fetchMsgs() {
    const msgData = await API.graphql({
      query: listMessages
    });
    setMsgs(msgData.data.listMessages.items)
  }

  return (
    <div>
    <h1 className="text-3xl font-bold underline">
    My messages
    </h1>
    {
      msgs.map((message , index)=> (
        <p key={index}>{message.firstName}</p>

      ))
    }
    </div>
    
  )
}
