import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
        <nav>
            <Link to="/">홈</Link>
            <Link to="/quiz">퀴즈</Link>
            <Link to="/ranking">랭킹</Link>
        </nav>
    </header>
  );
}

export default Header;
