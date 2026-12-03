import { useState } from "react";

function Signup({ onSubmit, onLogin }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert("아이디와 비밀번호를 입력하세요.");
            return;
        }

        onSubmit({
            username,
            password
        });
    };

    return (
        <section className="auth-card glass">

            <div className="auth-logo">I</div>

            <span className="section-label">
                JOIN US
            </span>

            <h2>회원가입</h2>
            <p>일산고등학교 홈페이지 회원이 되어 보세요.</p>

            <form onSubmit={handleSubmit}>

                <label>아이디</label>

                <input
                    type="text"
                    placeholder="아이디 입력"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <label>비밀번호</label>

                <input
                    type="password"
                    placeholder="비밀번호 입력"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className="btn-primary auth-submit">
                    가입하기
                </button>

            </form>

            <div className="auth-footer">
                이미 회원이신가요?

                <button onClick={onLogin}>
                    로그인
                </button>
            </div>

        </section>
    );
}

export default Signup;
