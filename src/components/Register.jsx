import { useState } from "react";

const Register = () => {
  const [input, setInput] = useState({
    name: "",
    birth: "",
    nation: "",
    intro: "",
  });

  console.log(input);

  const nameHandler = (e) => {
    setInput({
      ...input,
      name: e.target.value,
    });
  };
  const birthHandler = (e) => {
    setInput({
      ...input,
      birth: e.target.value,
    });
  };
  const nationHandler = (e) => {
    setInput({
      ...input,
      nation: e.target.value,
    });
  };
  const infoHandler = (e) => {
    setInput({
      ...input,
      intro: e.target.value,
    });
  };
  return (
    <>
      <div>
        <input placeholder="이름" onChange={nameHandler} value={input.name} />
      </div>
      <div>
        <input type="date" onChange={birthHandler} value={input.birth} />
      </div>
      <div>
        <select onChange={nationHandler} value={input.nation}>
          <option value=""></option>
          <option value="kr">한국</option>
          <option value="us">영국</option>
          <option value="uk">미국</option>
        </select>
      </div>
      <div>
        <textarea onChange={infoHandler} value={input.intro} />
      </div>
    </>
  );
};

export default Register;
