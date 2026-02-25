import { useState } from "react";

const Register = () => {
  const [name, setName] = useState("하키리");
  const [birth, setBirth] = useState("");
  const [nation, setNation] = useState("");
  const [info, setInfo] = useState("");
  const nameHandler = (e) => {
    console.log(e.target.value);
    setName(e.target.value);
  };
  const birthHandler = (e) => {
    setBirth(e.target.value);
  };
  const nationHandler = (e) => {
    setNation(e.target.value);
  };
  const infoHandler = (e) => {
    setInfo(e.target.value);
  };
  return (
    <>
      <div>
        <input placeholder="이름" onChange={nameHandler} value={name} />
      </div>
      <div>
        <input type="date" onChange={birthHandler} value={birth} />
        {birth}
      </div>
      <div>
        <select onChange={nationHandler} value={nation}>
          <option value=""></option>
          <option value="kr">한국</option>
          <option value="us">영국</option>
          <option value="uk">미국</option>
        </select>
        {nation}
      </div>
      <div>
        <textarea onChange={infoHandler} value={info} />
        {info}
      </div>
    </>
  );
};

export default Register;
