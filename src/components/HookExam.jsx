import useInput from '../hooks/useInput';

const HookExam = () => {
  const [input, onChange] = useInput();
  const [input2, onChange2] = useInput();
  return (
    <div>
      <input onChange={onChange} value={input} />
      <input onChange={onChange2} value={input2} />
    </div>
  );
};

export default HookExam;
