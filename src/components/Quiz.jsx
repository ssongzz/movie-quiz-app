import { useState, useEffect } from 'react';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function Quiz() {
  const [ movies, setMovies ] = useState([]);
  const [ correctAnswer, setCorrectAnswer ] = useState(null);
  const [ options, setOptions ] = useState([]);
  const [ correctRdo, setCorrectRdo ] = useState('');

  /* useEffect의 기본 사용
  useEffect(() => {
    async function fetchData() {
      const res = await axios.get("https://…");
    }
    fetchData();
  }, []);
  */
  useEffect(() => {
    async function fetchData() { // async는 비동기 함수. 여기서 await 사용 가능
      try { // API호출 중 에러가 날 수 있으니 try {} catch(err) {}
        const res = await axios.get("https://api.themoviedb.org/3/movie/popular", { // await를 붙였으므로 응답이 올때까지 기다렸다가 그 응답 객체를 res에 저장
          params: {
            api_key: API_KEY,
            language: "ko-KR",
          }
        });
        setMovies(res.data.results);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData(); // 비동기 함수 실행
  }, []);
  useEffect(() => {
    if (movies.length > 0) {
      const answer = movies[Math.floor(Math.random() * movies.length)];
      const wrongOptions = movies
        .filter(movie => movie.id !== answer.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
      const opts = [answer, ...wrongOptions].sort(() => Math.random() - 0.5);

      setCorrectAnswer(answer);
      setOptions(opts);
    }
  }, [movies]);

  if(movies.length === 0) {
    return <div> loading...</div>
  }

  const handleChange = (e) => {
    setCorrectRdo(e.target.value);
  }

  return (
    <div>
      {/*<pre>{JSON.stringify(movies, null, 2)}</pre>*/}
      {
        correctAnswer &&
          <div>
            <p>아래 포스터의 영화는 무엇일까요?</p>
            <img
                src={`https://image.tmdb.org/t/p/w200${correctAnswer.poster_path}`}
                alt={correctAnswer.title}
            />
          </div>
      }
      {
        options.map( movie =>
            <label htmlFor={movie.id} key={movie.id}>
              <input type="radio" id={movie.id} name="quiz" value={movie.id} onChange={handleChange} />{movie.title}
            </label>
        )
      }
      <p>{correctRdo}</p>
    </div>
  );
}

export default Quiz;
