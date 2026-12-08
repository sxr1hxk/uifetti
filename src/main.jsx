import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error('Uifetti failed while rendering.', error);
  }
  render() {
    if (this.state.failed) {
      return <main className="boot-error">
        <div className="boot-error-mark">u.</div>
        <p className="boot-error-kicker">UIFETTI / STARTUP CHECK</p>
        <h1>Something interrupted<br/><em>the experience.</em></h1>
        <p>The page hit a rendering error. Your browser can try loading it again.</p>
        <button onClick={() => window.location.reload()}>Reload Uifetti ↗</button>
      </main>;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><RootErrorBoundary><App /></RootErrorBoundary></React.StrictMode>
);
