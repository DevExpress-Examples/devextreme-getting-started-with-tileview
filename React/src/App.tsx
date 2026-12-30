import React from 'react';
import 'devextreme/dist/css/dx.fluent-next.blue.light.css';
import './App.css';
import { TileView } from 'devextreme-react/tile-view';
import { tiles } from './data';

function TileRender(data: { icon: string; title: string; text: string }): JSX.Element {
  return (
    <React.Fragment>
      <div className="icon-box">
        <i className={`dx-icon-${data.icon}`}></i>
      </div>
      <div className="text-box">
        <h3 className="tile-title">{data.title}</h3>
        <p className="tile-text">{data.text}</p>
      </div>
    </React.Fragment>
  );
}

function App(): JSX.Element {
  return (
    <React.Fragment>
      <div className='demo-container'>
        <TileView
          dataSource={tiles}
          itemMargin={16}
          baseItemWidth={280}
          baseItemHeight={160}
          height={368}
          activeStateEnabled={false}
          itemRender={TileRender}
        />
      </div>
    </React.Fragment>
  );
}

export default App;
