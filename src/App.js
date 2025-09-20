import { Member } from "./Member";
import React, { useState } from "react";
import AboutUs from "./AboutUs.js";
import "./App.css";
//jsx javascript xml is used. So that we can use html directly in react application
function App() {
  const people = [
    { name: "Ravi Kumar", city: "Hyderabad" },
    { name: "Lakshmi Devi", city: "Vijayawada" },
    { name: "Anil Reddy", city: "Warangal" },
    { name: "Sita Mahalakshmi", city: "Visakhapatnam" },
    { name: "Kiran Babu", city: "Guntur" },
    { name: "Padmaja Rani", city: "Nellore" },
    { name: "Rajesh Naidu", city: "Tirupati" },
    { name: "Sunitha Rao", city: "Karimnagar" },
    { name: "Suresh Chandra", city: "Kakinada" },
    { name: "Deepika Reddy", city: "Khammam" },
    { name: "Prakash Varma", city: "Rajahmundry" },
    { name: "Madhavi Latha", city: "Nizamabad" },
    { name: "Venkatesh Goud", city: "Kadapa" },
    { name: "Swapna Kumari", city: "Anantapur" },
    { name: "Ramesh Babu", city: "Machilipatnam" },
    { name: "Meena Kumari", city: "Eluru" },
    { name: "Chandrakala Devi", city: "Ongole" },
    { name: "Harish Reddy", city: "Adilabad" },
    { name: "Jyothi Priya", city: "Srikakulam" },
    { name: "Naveen Teja", city: "Mahbubnagar" },
    { name: "Sharada Devi", city: "Miryalaguda" },
    { name: "Vinod Kumar", city: "Proddatur" },
    { name: "Bhavani Reddy", city: "Nandyal" },
    { name: "Srinivas Rao", city: "Tenali" },
    { name: "Uma Maheshwari", city: "Chittoor" },
    { name: "Gopal Krishna", city: "Zaheerabad" },
    { name: "Radha Rani", city: "Mancherial" },
    { name: "Kalyan Kumar", city: "Medak" },
    { name: "Geetha Lakshmi", city: "Bhimavaram" },
    { name: "Mahesh Raju", city: "Hanamkonda" },
  ];
  const [luckyPerson, setLuckyPerson] = useState("");
  const [isLoading, setLoading] = useState(false);
  function pickPerson() {
    setLoading(true);
    const randomNumber = Math.floor(Math.random() * people.length);
    console.log(
      `${people[randomNumber].name} from ${people[randomNumber].city}`
    );
    const luckyMessage = `${people[randomNumber].name} from ${people[randomNumber].city}`;

    setTimeout(function () {
      setLuckyPerson(luckyMessage);
      setLoading(false);
    }, 3000);
  }
  return (
    <div>
      <h1 className="header">My First React Project</h1>
      <div className="app-in-center">
        <AboutUs />
        <h2>Members</h2>
        <div className="members-container">
          {people.map(function (member, index) {
            return <Member key={index} name={member.name} city={member.city} />;
          })}
          {/* <Member name="Prakash" city="Hyderabad" />
        <Member name="Harsha" city="Guntur" />
        <Member name="Sai" city="Vijaywada" /> */}
        </div>
        {isLoading && <h3 style={{ textAlign: "center" }}>Loading...</h3>}
        <h2 style={{ textAlign: "center" }}>{luckyPerson}</h2>
        <div className="buttonDiv">
          <button className="pickButton" onClick={pickPerson}>
            Pick a member
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
