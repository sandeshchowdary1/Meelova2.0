
import React from "react";
import { useLocation } from "react-router-dom";
import UPB_Home from "./UPB_Home";

const UP_BYEvent = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const eventName = params.get("event") || "Wedding"; // default

  return (
    <div className="up-by-event-wrapper">
      <UPB_Home eventName={eventName} />
    </div>
  );
};

export default UP_BYEvent;


// import React from 'react';
// import UPB_Home from './UPB_Home';
// // You might import global styles or context providers here if needed

// /**
//  * The main container component for the entire "Browse By Event" feature set.
//  * This acts as a wrapper for the U-PB_Home page and could manage
//  * global state (like current search filters) or authentication context
//  * for this section of the application.
//  */
// const UP_BYEvent = () => {
//   return (
//     // You could apply a specific layout class here if the entire event feature
//     // needed distinct styling from the rest of the application.
//     <div className="up-by-event-wrapper">
//       {/*
//         We render the U_PB_Home component, which contains the sidebar
//         and the main content with the cards.
//       */}
//       <UPB_Home />
//     </div>
//   );
// };

// export default UP_BYEvent;