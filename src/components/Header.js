function Header({ user, onLogin, onSignup, onLogout, onHome }) {
    return (
        <header className="header glass">
            <div className="school-logo" onClick={onHome}>
                <div className="logo-icon">I</div>
                <div>
                    <h2>ILSAN HIGH SCHOOL</h2>
                    <span>일산고등학교</span>
                </div>
            </div>

            <nav className="header-menu">
                <a href="#home" onClick={onHome}>홈</a>
                <a href="#board">학교소식</a>
                <a href="#board">공지사항</a>
                <a href="#board">자유게시판</a>
            </nav>

            <div className="header-auth">
                {user ? (
                    <>
                        <span className="user-name">
                            {user.username}님{user.role === "ADMIN" ? " (관리자)" : ""}
                        </span>
                        <button className="btn-outline"
                            onClick={onLogout}>
                            로그아웃
                        </button>
                    </>
                ) : (
                    <>
                        <button className="btn-outline"
                            onClick={onLogin}>
                            로그인
                        </button>
                        <button className="btn-primary"
                            onClick={onSignup}>
                            회원가입
                        </button>
                    </>
                )}
            </div>
        </header>
    );
}

export default Header;