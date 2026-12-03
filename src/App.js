import { useEffect, useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/sidebar";
import BoardList from "./components/BoardList";
import BoardDetail from "./components/BoardDetail";
import BoardWrite from "./components/BoardWrite";
import Login from "./components/Login";
import Signup from "./components/Signup";

import {
  apiRequest,
  getBoardList,
  getLoginUser,
  login,
  signup,
  createBoard,
  updateBoard,
  deleteBoard,
} from "./api/api";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [boards, setBoards] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [selectedBoard, setSelectedBoard] = useState(null);
  const [editingBoard, setEditingBoard] = useState(null);

  const [page, setPage] = useState("home");

  const [loading, setLoading] = useState(true);

  // 세션 만료 시 프런트엔드 자동 로그아웃 처리
  const handleSessionExpired = () => {
    setUser(null);
    setSelectedBoard(null);
    setEditingBoard(null);
    alert("세션이 만료되어 자동 로그아웃되었습니다. 다시 로그인해 주세요.");
    setPage("login");
  };

  // 초기 실행
  useEffect(() => {
    initialize();
  }, []);

  // 로그인 상태일 때 1분마다 백엔드 세션(30분) 만료 여부 동기화
  useEffect(() => {
    if (!user) return;

    const intervalId = setInterval(async () => {
      try {
        await getLoginUser();
      } catch (error) {
        handleSessionExpired();
      }
    }, 60 * 1000);

    return () => clearInterval(intervalId);
  }, [user]);

  // 초기 데이터
  const initialize = async () => {
    try {
      const loginUser = await getLoginUser();
      setUser(loginUser);
    } catch (error) {
      setUser(null);
    }

    await loadBoards(0);
    setLoading(false);
  };

  // 게시글 목록 (최신순 + 10개 페이징)
  const loadBoards = async (pageNumber = 0) => {
    try {
      const data = await getBoardList(pageNumber);
      if (data && Array.isArray(data.content)) {
        setBoards(data.content);
        setCurrentPage(data.number ?? pageNumber);
        setTotalPages(data.totalPages ?? 1);
      } else if (Array.isArray(data)) {
        setBoards(data);
        setCurrentPage(0);
        setTotalPages(1);
      } else {
        setBoards([]);
        setCurrentPage(0);
        setTotalPages(0);
      }
    } catch (error) {
      alert("게시글을 불러오지 못했습니다.");
    }
  };

  // 로그인
  const handleLogin = async (formData) => {
    try {
      await login(formData);

      const loginUser = await getLoginUser();

      setUser(loginUser);
      setPage("home");

      alert("로그인되었습니다.");
    } catch (error) {
      alert("로그인에 실패했습니다. 아이디와 비밀번호를 확인하세요.");
    }
  };

  // 회원가입
  const handleSignup = async (formData) => {
    try {
      await signup(formData);

      alert("회원가입이 완료되었습니다.");

      setPage("login");
    } catch (error) {
      alert("회원가입에 실패했습니다.\n" + error.message);
    }
  };

  // 로그아웃
  const handleLogout = async () => {
    try {
      await apiRequest("/api/auth/logout", {
        method: "POST",
      });
    } catch (error) {
      // 이미 백엔드 세션이 만료된 경우에도 프런트엔드 상태는 정상 로그아웃 처리
    }

    setUser(null);
    setSelectedBoard(null);
    setEditingBoard(null);
    setPage("home");

    alert("로그아웃되었습니다.");
  };

  // 게시글 등록 (새 글은 맨 위에 뜨므로 0페이지로 이동)
  const handleCreateBoard = async (board) => {
    if (!user) {
      alert("로그인 후 이용할 수 있습니다.");
      setPage("login");
      return;
    }

    try {
      await createBoard(board);

      alert("게시글이 등록되었습니다.");

      await loadBoards(0);

      setPage("board");
    } catch (error) {
      if (error.message?.includes("401") || error.message?.includes("로그인")) {
        handleSessionExpired();
        return;
      }
      alert("게시글 등록에 실패했습니다.\n" + error.message);
    }
  };

  // 게시글 수정 화면으로 이동
  const handleEditBoard = (board) => {
    setEditingBoard(board);
    setPage("edit");
  };

  // 게시글 수정 저장
  const handleUpdateBoard = async (board) => {
    if (!user || !editingBoard) {
      alert("로그인이 필요합니다.");
      return;
    }

    try {
      const updated = await updateBoard(editingBoard.id, board);

      alert("게시글이 수정되었습니다.");

      setEditingBoard(null);
      await loadBoards(currentPage);

      if (updated) {
        setSelectedBoard(updated);
        setPage("detail");
      } else {
        setPage("board");
      }
    } catch (error) {
      if (error.message?.includes("401") || error.message?.includes("로그인")) {
        handleSessionExpired();
        return;
      }
      alert("게시글 수정에 실패했습니다.\n" + error.message);
    }
  };

  // 게시글 삭제
  const handleDeleteBoard = async (id) => {
    if (!user) {
      alert("로그인이 필요합니다.");
      return;
    }

    if (!window.confirm("정말 삭제하시겠습니까?")) {
      return;
    }

    try {
      await deleteBoard(id);

      alert("게시글이 삭제되었습니다.");

      setSelectedBoard(null);

      // 현재 페이지의 마지막 글을 삭제한 경우 이전 페이지로 이동
      const nextPage =
        boards.length === 1 && currentPage > 0 ? currentPage - 1 : currentPage;
      await loadBoards(nextPage);

      setPage("board");
    } catch (error) {
      if (error.message?.includes("401") || error.message?.includes("로그인")) {
        handleSessionExpired();
        return;
      }
      alert("게시글 삭제에 실패했습니다.\n" + error.message);
    }
  };

  // 게시글 선택
  const handleSelectBoard = (board) => {
    setSelectedBoard(board);
    setPage("detail");
  };

  // 홈 화면
  const renderHome = () => {
    return (
      <>
        <section className="hero-card glass">
          <div className="hero-content">
            <span className="section-label">WELCOME TO ILSAN HIGH SCHOOL</span>

            <h1>
              꿈을 키우고
              <br />
              미래를 만드는 학교
            </h1>

            <p>함께 배우고 성장하는 일산고등학교입니다.</p>

            <button
              className="btn-primary"
              onClick={() => {
                loadBoards(0);
                setPage("board");
              }}
            >
              학교 소식 보기 →
            </button>
          </div>

          <div className="hero-symbol">
            <div className="hero-circle">I</div>
          </div>
        </section>

        <div className="bento-grid">
          <div className="bento-card glass bento-blue">
            <span>🏫</span>
            <p>OUR SCHOOL</p>
            <h3>학교 소개</h3>
            <small>꿈과 희망을 키우는 교육</small>
          </div>

          <div className="bento-card glass">
            <span>📢</span>
            <p>SCHOOL NEWS</p>
            <h3>학교 소식</h3>
            <small>학교의 다양한 소식을 확인하세요.</small>
            <button
              className="text-button"
              onClick={() => {
                loadBoards(0);
                setPage("board");
              }}
            >
              바로가기 →
            </button>
          </div>

          <div className="bento-card glass">
            <span>💬</span>
            <p>COMMUNITY</p>
            <h3>자유게시판</h3>
            <small>학교 구성원들과 소통하세요.</small>
            <button
              className="text-button"
              onClick={() => {
                loadBoards(0);
                setPage("board");
              }}
            >
              바로가기 →
            </button>
          </div>

          <div className="bento-card glass bento-dark">
            <span>📚</span>
            <p>EDUCATION</p>
            <h3>배움과 성장</h3>
            <small>오늘의 배움이 내일의 미래가 됩니다.</small>
          </div>
        </div>

        <BoardList
          boards={boards.slice(0, 5)}
          user={user}
          onSelect={handleSelectBoard}
          onWrite={() => setPage("write")}
        />
      </>
    );
  };

  // 게시판 화면
  const renderPage = () => {
    switch (page) {
      case "home":
        return renderHome();

      case "board":
        return (
          <BoardList
            boards={boards}
            user={user}
            onSelect={handleSelectBoard}
            onWrite={() => setPage("write")}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(newPage) => loadBoards(newPage)}
          />
        );

      case "detail":
        return (
          <BoardDetail
            board={selectedBoard}
            user={user}
            onBack={() => setPage("board")}
            onDelete={handleDeleteBoard}
            onEdit={handleEditBoard}
          />
        );

      case "write":
        return user ? (
          <BoardWrite
            onSubmit={handleCreateBoard}
            onCancel={() => setPage("board")}
          />
        ) : (
          <Login onSubmit={handleLogin} onSignup={() => setPage("signup")} />
        );

      case "edit":
        return user ? (
          <BoardWrite
            editBoard={editingBoard}
            onSubmit={handleUpdateBoard}
            onCancel={() => {
              setEditingBoard(null);
              setPage("detail");
            }}
          />
        ) : (
          <Login onSubmit={handleLogin} onSignup={() => setPage("signup")} />
        );

      case "login":
        return (
          <Login onSubmit={handleLogin} onSignup={() => setPage("signup")} />
        );

      case "signup":
        return (
          <Signup onSubmit={handleSignup} onLogin={() => setPage("login")} />
        );

      default:
        return renderHome();
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">일산고등학교 홈페이지 로딩 중...</div>
    );
  }

  return (
    <div className="app-container">
      <Header
        user={user}
        onLogin={() => setPage("login")}
        onSignup={() => setPage("signup")}
        onLogout={handleLogout}
        onHome={() => {
          loadBoards(0);
          setPage("home");
        }}
      />

      <div className="main-layout">
        <Sidebar
          onHome={() => {
            loadBoards(0);
            setPage("home");
          }}
          onBoard={() => {
            loadBoards(0);
            setPage("board");
          }}
        />

        <main className="main-content">{renderPage()}</main>
      </div>

      <footer className="footer">
        <h3>ILSAN HIGH SCHOOL</h3>
        <p>일산고등학교 | 꿈을 키우고 미래를 만드는 학교</p>
        <small>Copyright © Ilsan High School. All Rights Reserved.</small>
      </footer>
    </div>
  );
}

export default App;