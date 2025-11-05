function Title2({ text1, text2 }) {
  return (
    <>
      <div className="flex gap-1 title-sub highlight">
        <p className="upper flex">
          {text1} <span className="title-2">{text2}</span>
        </p>
        <p className="line"></p>
      </div>
    </>
  );
}

export default Title2;
