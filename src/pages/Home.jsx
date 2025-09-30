import { useState } from 'react';

function Home() {
  const [ name, setName ] = useState('홍길동');

  return (
      <div>
        <button type="button" onClick={() => setName('이순신')}>이순신 이름변경!</button>
        <button type="button" onClick={() => setName('홍길동')}>버튼 클릭</button>
        <p>{ name }</p>
      </div>
  );
}

export default Home;