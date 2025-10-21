import logo from './logo.svg';
import './App.css';
import { use, useEffect, useState } from 'react';

import * as Sentry from "@sentry/react";

export function  App(props) {
  const [show, setShow] = useState(true);
const b = 2;
  const submitLog = () => {
    const abc = 1;
    console.log(process.env, process.env);

    //console.log('deidanji', abc.ggg.aaa)
      // Send a log before throwing the error
  //       Sentry.logger.info('User triggered test error', {
  //         action: 'test_error_button_click',
  //       });
  //       throw new Error('react error');
  // abc
  b()
  }
  return (
    <div className="App">
      <header className="App-header">
        <button onClick={submitLog}>测试错误上报</button>
        <img src={logo} className="App-logo" alt="logo"  />
        <div>{props.aiAnalysis}</div>
      </header>
    </div>
  );
}

export default App;
