const Main = () => {
  const { isLogin } = { name: "이정환", isLogin: false };
  return <>{isLogin ? <div>로그아웃</div> : <div>로그인</div>}</>;
};

export default Main;
