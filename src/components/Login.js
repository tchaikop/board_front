import { useState } from "react";

function Login({ onSubmit, onSignup }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username || !password) {
            alert("아이디와 비밀번호를 입력하세요.");
            return;
        }

        onSubmit({ username, password });
    };

    return (
        <section className="auth-card glass">

            <div className="auth-logo">I</div>

            <span className="section-label">
                ILSAN HIGH SCHOOL
            </span>

            <h2>로그인</h2>
            <p>일산고등학교 홈페이지에 오신 것을 환영합니다.</p>

            <form onSubmit={handleSubmit}>

                <label>아이디</label>

                <input
                    type="text"
                    placeholder="아이디를 입력하세요."
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <label>비밀번호</label>

                <input
                    type="password"
                    placeholder="비밀번호를 입력하세요."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className="btn-primary auth-submit">
                    로그인
                </button>

            </form>

            <div className="auth-footer">
                아직 회원이 아니신가요?

                <button onClick={onSignup}>
                    회원가입
                </button>
            </div>

        </section>
    );
}

export default Login;
