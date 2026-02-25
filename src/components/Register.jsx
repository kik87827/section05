import { useState } from "react";

const Register = () => {
  const [input, setInput] = useState({
    name: "",
    birth: "",
    nation: "",
    intro: "",
  });

  console.log(input);

  const onChange = (e) => {
    console.log(e.target.name, e.target.value);
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  /* const nameHandler = (e) => {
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
  }; */
  return (
    <>
      <div>
        <input
          placeholder="이름"
          onChange={onChange}
          value={input.name}
          name="name"
        />
      </div>
      <div>
        <input
          type="date"
          onChange={onChange}
          value={input.birth}
          name="birth"
        />
      </div>
      <div>
        <select onChange={onChange} value={input.nation} name="nation">
          <option value=""></option>
          <option value="kr">한국</option>
          <option value="uk">영국</option>
          <option value="us">미국</option>
        </select>
      </div>
      <div>
        <textarea onChange={onChange} value={input.intro} name="intro" />
      </div>
    </>
  );
};

export default Register;
