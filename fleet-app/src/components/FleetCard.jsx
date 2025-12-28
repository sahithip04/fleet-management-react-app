import React from "react";

const FleetCard = ({ fleet, onUpdate, onToggle, onDelete})=> {
    return (
        <div style={{ border: "1px solid gray", padding: 10, marginBottom: 10}}>
            <img style={{width: 400}} src="https://static.vecteezy.com/system/resources/thumbnails/053/733/179/small/every-detail-of-a-sleek-modern-car-captured-in-close-up-photo.jpg"
            alt="vehicle" />
            <p>Reg No: {fleet.regNo}</p>
            <p>Category: {fleet.category}</p>
            <p>Driver: {fleet.driver}</p>
            <p>Status: {fleet.available}</p>

            <button onClick={()=> onUpdate(fleet.id)}>
                Update Driver
            </button>

            <button onClick={()=> onToggle(fleet.id)}>Toggle Availability</button>
            <button onClick={()=> onDelete(fleet.id)}>Delete</button>
        </div>
    );
};

export default React.memo(FleetCard);