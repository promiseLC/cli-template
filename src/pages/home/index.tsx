import React, { useState } from 'react';

import styles from './index.module.scss';
import { Button } from 'antd';



const Home: React.FC = () => {
  const [count, setCount] = useState(0);
  return (
    <div className={styles.home}>
      首页
      <Button type="primary" onClick={() => setCount(count + 1)}>点击</Button>
      <p>点击次数: {count}</p>
    </div>
  );
};

export default Home;
