import React from 'react';
import {useEventSource} from '../hooks';
export default function Live(){const ev=useEventSource('/api/live',4);return<div className="live"><span className="dot"/>LIVE {ev.map(e=><span key={e.t}>{e.text}</span>)}</div>}
