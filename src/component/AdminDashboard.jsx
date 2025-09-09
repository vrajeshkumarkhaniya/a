import { useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {

  

  return (
    <div className="admin-dashboard">

        <input type="text" onChange={(e) => setImg(e.target.value)} value={Img}/>
        <input type="text" onChange={(e) => setName(e.target.value)} value={Name}/>
        <input type="text" onChange={(e) => setDescription(e.target.value)} value={description}/>
        <input type="text" onChange={(e) => setPrice(e.target.value)} value={price}/>
      
    </div>
  );
};

export default AdminDashboard;
