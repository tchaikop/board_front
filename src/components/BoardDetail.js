function BoardDetail({
    board,
    user,
    onBack,
    onDelete,
    onEdit
}) {
    if (!board) return null;

    const isWriter =
        user &&
        board.author?.username === user.username;

    return (
        <section className="detail-card glass">

            <div className="detail-top">
                <span className="section-label">
                    SCHOOL COMMUNITY
                </span>

                <span className="board-number">
                    NO. {board.id}
                </span>
            </div>

            <h2>{board.title}</h2>

            <div className="detail-info">
                <span>
                    작성자 : {board.author?.username}
                </span>
            </div>

            <div className="detail-content">
                {board.content}
            </div>

            <div className="detail-actions">
                <button
                    className="btn-outline"
                    onClick={onBack}>
                    목록으로
                </button>

                {isWriter && (
                    <>
                        <button
                            className="btn-outline"
                            onClick={() => onEdit(board)}>
                            수정
                        </button>

                        <button
                            className="btn-danger"
                            onClick={() => onDelete(board.id)}>
                            삭제
                        </button>
                    </>
                )}
            </div>

        </section>
    );
}

export default BoardDetail;
