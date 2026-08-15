import "./profile.css";

function About() {
  const introduction =
    "안녕하세요! 저는 리액트 프론트앤드를 공부하는 학생입니다.";
  const hobby = "game";
  const dream = "돈 많은 백수";
  return (
    <section className="about-section">
      <h2>About Me</h2>
      <p>{introduction}</p>
      <p>
        <strong>취미:</strong>
        {hobby}
      </p>
      <p>
        <strong>꿈:</strong>
        {dream}
      </p>
    </section>
  );
}

export default About;
