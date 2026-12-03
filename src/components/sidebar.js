function Sidebar({ onHome, onBoard }) {
    return (
        <aside className="sidebar glass">
            <div className="sidebar-title">
                SCHOOL MENU
            </div>

            <ul>
                <li onClick={onHome}>
                    <span>🏫</span> 학교소개
                </li>
                <li onClick={onBoard}>
                    <span>📢</span> 학교소식
                </li>
                <li onClick={onBoard}>
                    <span>📋</span> 공지사항
                </li>
                <li onClick={onBoard}>
                    <span>💬</span> 자유게시판
                </li>
            </ul>

            <div className="sidebar-bottom">
                <div className="sidebar-banner">
                    <span>꿈을 향한 도전</span>
                    <h3>일산고등학교</h3>
                    <p>미래를 만들어가는 교육</p>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
