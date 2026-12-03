function BoardList({
    boards,
    user,
    onSelect,
    onWrite
}) {
    return (
        <section className="board-card glass" id="board">

            <div className="section-heading">
                <div>
                    <span className="section-label">
                        SCHOOL COMMUNITY
                    </span>
                    <h2>학교 게시판</h2>
                    <p>일산고등학교의 다양한 소식을 나누어 보세요.</p>
                </div>

                {user && (
                    <button
                        className="btn-primary"
                        onClick={onWrite}>
                        + 글쓰기
                    </button>
                )}
            </div>

            <div className="board-table">
                <div className="board-row board-header">
                    <span>번호</span>
                    <span>제목</span>
                    <span>작성자</span>
                </div>

                {boards.length === 0 ? (
                    <div className="empty-board">
                        등록된 게시글이 없습니다.
                    </div>
                ) : (
                    boards.map((board) => (
                        <div
                            className="board-row"
                            key={board.id}
                            onClick={() => onSelect(board)}
                        >
                            <span>{board.id}</span>

                            <span className="board-title">
                                {board.title}
                            </span>

                            <span>
                                {board.author?.username || "관리자"}
                            </span>
                        </div>
                    ))
                )}
            </div>

            {!user && (
                <p className="login-guide">
                    게시글을 작성하려면 로그인해 주세요.
                </p>
            )}

        </section>
    );
}

export default BoardList;
