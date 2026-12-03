import { useEffect, useState } from "react";

function BoardWrite({ editBoard, onSubmit, onCancel }) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (editBoard) {
            setTitle(editBoard.title);
            setContent(editBoard.content);
        } else {
            setTitle("");
            setContent("");
        }
    }, [editBoard]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("제목을 입력하세요.");
            return;
        }

        if (!content.trim()) {
            alert("내용을 입력하세요.");
            return;
        }

        onSubmit({
            title,
            content
        });
    };

    return (
        <section className="write-card glass">

            <span className="section-label">
                {editBoard ? "EDIT ARTICLE" : "NEW ARTICLE"}
            </span>

            <h2>{editBoard ? "게시글 수정" : "게시글 작성"}</h2>

            <form onSubmit={handleSubmit}>

                <label>제목</label>

                <input
                    type="text"
                    placeholder="제목을 입력하세요."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label>내용</label>

                <textarea
                    placeholder="게시글 내용을 입력하세요."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="10"
                />

                <div className="write-actions">

                    <button
                        type="button"
                        className="btn-outline"
                        onClick={onCancel}>
                        취소
                    </button>

                    <button
                        type="submit"
                        className="btn-primary">
                        {editBoard ? "수정완료" : "등록하기"}
                    </button>

                </div>

            </form>

        </section>
    );
}

export default BoardWrite;