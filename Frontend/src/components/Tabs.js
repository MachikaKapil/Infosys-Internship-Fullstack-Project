// import { useState } from 'react';
// import './Tabs.css';
// import { FaHome, FaChartLine, FaLightbulb, FaCommentDots } from 'react-icons/fa';

// const tabIcons = {
//   'Overview': <FaHome />,
//   'Trends': <FaChartLine />,
//   'Insights': <FaLightbulb />,
//   'Feedback': <FaCommentDots />,
// };

// function Tabs({ tabs }) {
//   const [activeTab, setActiveTab] = useState(Object.keys(tabs)[0]);

//   return (
//     <div className="tabs-container">
//       <div className="tab-buttons">
//         {Object.keys(tabs).map((tab) => (
//           <button
//             key={tab}
//             className={activeTab === tab ? 'active' : ''}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tabIcons[tab]} <span>{tab}</span>
//           </button>
//         ))}
//       </div>
//       <div className="tab-content fade-in">{tabs[activeTab]}</div>
//     </div>
//   );
// }

// export default Tabs;

import { useState } from 'react';
import './Tabs.css';
import { FaHome, FaChartLine, FaLightbulb, FaCommentDots } from 'react-icons/fa';

const tabIcons = {
  'Overview': <FaHome />,
  'Trends': <FaChartLine />,
  'Insights': <FaLightbulb />,
  'Feedback': <FaCommentDots />,
};

function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(Object.keys(tabs)[0]);

  return (
    <div className="tabs-layout">
      <aside className="sidebar">
        {Object.keys(tabs).map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tabIcons[tab]} <span>{tab}</span>
          </button>
        ))}
      </aside>
      <main className="tab-content fade-in">
        {tabs[activeTab]}
      </main>
    </div>
  );
}

export default Tabs;