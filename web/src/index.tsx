/* @refresh reload */

import './index.css';
import { App } from './app';
import { render } from 'solid-js/web';

const root = document.getElementById('root');

render(() => <App />, root!);
